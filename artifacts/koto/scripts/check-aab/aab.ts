/**
 * Reads what matters for Play out of an Android App Bundle, with no Java and no dependency: the manifest (a bundle
 * keeps it as aapt2's protobuf `XmlNode`, not as binary XML), the JS, the key that signed it and the 64-bit libraries.
 * Copied from the concursos-app repo (scripts/check-aab), with this app's own checks.
 */
import { X509Certificate } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';

const PACKAGE = 'com.pingo.japones';
const MIN_TARGET_SDK = 36;
/** Google's test ids, the app's and the units'. */
const GOOGLE_SAMPLE_PUBLISHER = 'ca-app-pub-3940256099942544';
const ADMOB_APP_ID_KEY = 'com.google.android.gms.ads.APPLICATION_ID';
const MANIFEST = 'base/manifest/AndroidManifest.xml';
/** Where Capacitor puts the web build. */
const WEB = 'base/assets/public/';
/** The daily reminder is an inexact alarm, and Play asks for a declaration from whoever has one of these (slice 6 of plan play-app). */
const UNWANTED_PERMISSIONS = ['android.permission.SCHEDULE_EXACT_ALARM', 'android.permission.USE_EXACT_ALARM'];
/** The pages of the newer phones. Play has refused a library made for smaller ones since 2025-11-01. */
const PAGE_BYTES = 16_384;

// --- zip ---

const END_OF_DIRECTORY = 0x06054b50;
const DIRECTORY_ENTRY = 0x02014b50;

type Entry = { name: string; read: () => Buffer };

/** Every file of the zip, taken out only when read. */
function entriesOf(zip: Buffer): Entry[] {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end === -1 || zip.readUInt32LE(end) !== END_OF_DIRECTORY) throw new Error('not a zip file, or a cut one');
  const entries: Entry[] = [];
  let at = zip.readUInt32LE(end + 16);
  for (let i = zip.readUInt16LE(end + 10); i > 0; i -= 1) {
    if (zip.readUInt32LE(at) !== DIRECTORY_ENTRY) throw new Error('broken zip directory');
    const method = zip.readUInt16LE(at + 10);
    const size = zip.readUInt32LE(at + 20);
    const nameLength = zip.readUInt16LE(at + 28);
    const local = zip.readUInt32LE(at + 42);
    const name = zip.toString('utf8', at + 46, at + 46 + nameLength);
    entries.push({
      name,
      read() {
        const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
        const data = zip.subarray(start, start + size);
        if (method === 0) return data;
        if (method === 8) return inflateRawSync(data);
        throw new Error(`${name}: unknown zip method ${method}`);
      },
    });
    at += 46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  return entries;
}

// --- protobuf manifest (field numbers from aapt2's Resources.proto) ---

type Field = { number: number; bytes: Buffer; varint: number };

function fieldsOf(message: Buffer): Field[] {
  const fields: Field[] = [];
  let at = 0;
  const varint = () => {
    let value = 0;
    for (let scale = 1; ; scale *= 128) {
      const byte = message[at];
      if (byte === undefined) throw new Error('broken manifest protobuf');
      at += 1;
      value += (byte & 127) * scale;
      if (byte < 128) return value;
    }
  };
  while (at < message.length) {
    const tag = varint();
    const field: Field = { number: Math.floor(tag / 8), bytes: Buffer.alloc(0), varint: 0 };
    const wire = tag % 8;
    if (wire === 0) field.varint = varint();
    else {
      const length = wire === 2 ? varint() : wire === 5 ? 4 : wire === 1 ? 8 : Number.NaN;
      if (!(at + length <= message.length)) throw new Error('broken manifest protobuf');
      field.bytes = message.subarray(at, at + length);
      at += length;
    }
    fields.push(field);
  }
  return fields;
}

type Element = { name: string; attributes: Map<string, string>; children: Element[] };

/** The attribute's text; when aapt2 kept only the compiled value, the integer in it. */
function attributeOf(message: Buffer): [string, string] {
  const fields = fieldsOf(message);
  const text = (number: number) => fields.find((field) => field.number === number)?.bytes.toString('utf8') ?? '';
  const value = text(3);
  if (value !== '') return [text(2), value];
  const item = fields.find((field) => field.number === 6);
  const primitive = item && fieldsOf(item.bytes).find((field) => field.number === 7);
  const integer = primitive && fieldsOf(primitive.bytes).find((field) => field.number === 6 || field.number === 7);
  return [text(2), integer ? String(integer.varint) : ''];
}

function elementOf(node: Buffer): Element | undefined {
  const element = fieldsOf(node).find((field) => field.number === 1);
  if (!element) return undefined;
  const fields = fieldsOf(element.bytes);
  return {
    name: fields.find((field) => field.number === 3)?.bytes.toString('utf8') ?? '',
    attributes: new Map(fields.filter((field) => field.number === 4).map((field) => attributeOf(field.bytes))),
    children: fields.filter((field) => field.number === 5).flatMap((field) => elementOf(field.bytes) ?? []),
  };
}

type Manifest = {
  packageName?: string;
  versionCode?: string;
  versionName?: string;
  targetSdk?: string;
  admobAppId?: string;
  permissions: string[];
};

function parseManifest(protobuf: Buffer): Manifest {
  const root = elementOf(protobuf);
  if (root?.name !== 'manifest') throw new Error('the manifest has no <manifest> root');
  const metaData = root.children
    .filter((child) => child.name === 'application')
    .flatMap((application) => application.children)
    .find((child) => child.name === 'meta-data' && child.attributes.get('name') === ADMOB_APP_ID_KEY);
  return {
    packageName: root.attributes.get('package'),
    versionCode: root.attributes.get('versionCode'),
    versionName: root.attributes.get('versionName'),
    targetSdk: root.children.find((child) => child.name === 'uses-sdk')?.attributes.get('targetSdkVersion'),
    admobAppId: metaData?.attributes.get('value'),
    permissions: root.children.filter((child) => child.name === 'uses-permission').map((child) => child.attributes.get('name') ?? ''),
  };
}

// --- the key and the libraries ---

const SEQUENCE = Buffer.from([0x30, 0x82]);

/** SHA-256 of the certificate in the bundle's signature. */
function certificateOf(entries: Entry[]): string | undefined {
  const block = entries.find(({ name }) => /^META-INF\/[^/]+\.(RSA|EC|DSA)$/.test(name))?.read();
  if (!block) return undefined;
  // It is one of the sequences inside a PKCS #7 block, each with its length in two bytes: the first that reads as X.509.
  for (let at = block.indexOf(SEQUENCE); at !== -1; at = block.indexOf(SEQUENCE, at + 1)) {
    try {
      return new X509Certificate(block.subarray(at, at + 4 + block.readUInt16BE(at + 2))).fingerprint256;
    } catch {
      // Another part of the block.
    }
  }
  return undefined;
}

const LOADED = 1;

/** The smallest alignment among the parts of a 64-bit ELF file that go into memory. */
function alignmentOf(elf: Buffer): number {
  const start = Number(elf.readBigUInt64LE(0x20));
  const size = elf.readUInt16LE(0x36);
  const parts = Array.from({ length: elf.readUInt16LE(0x38) }, (_, index) => start + index * size);
  return Math.min(...parts.filter((at) => elf.readUInt32LE(at) === LOADED).map((at) => Number(elf.readBigUInt64LE(at + 0x30))));
}

// --- checks ---

export type RealAds = { appId: string; bannerUnit: string };

/** What is wrong with the two ids of the AdMob console, before a build is made with them. */
export function problemsOfAds({ appId, bannerUnit }: RealAds): string[] {
  const problems: string[] = [];
  if (!/^ca-app-pub-\d+~\d+$/.test(appId)) problems.push('ADMOB_APP_ID is missing or is not an app id (ca-app-pub-…~…)');
  else if (appId.startsWith(GOOGLE_SAMPLE_PUBLISHER)) problems.push("ADMOB_APP_ID is Google's test app");
  if (!/^ca-app-pub-\d+\/\d+$/.test(bannerUnit)) problems.push('VITE_ADMOB_BANNER_UNIT is missing or is not a unit (ca-app-pub-…/…)');
  else if (bannerUnit.startsWith(GOOGLE_SAMPLE_PUBLISHER)) problems.push("VITE_ADMOB_BANNER_UNIT is Google's test banner");
  if (problems.length === 0 && appId.split('~')[0] !== bannerUnit.split('/')[0]) problems.push('the AdMob app and the banner are of different accounts');
  return problems;
}

export type Expected = {
  versionCode: string;
  /** SHA-256 of the certificate of the key that should have signed it, as `keytool -list -v` prints it. */
  certificate: string;
  /**
   * Null for the internal and the closed test: people who tap everything come to them, and a tap of theirs on a real ad
   * is invalid traffic.
   */
  ads: RealAds | null;
};

/**
 * Google's test banner is in every bundle, as the fallback of adapters/android/ads.tsx, so finding it proves nothing.
 * What tells the two kinds of build apart is a unit that is not Google's.
 */
export function problemsOf(aab: Buffer, { versionCode, certificate, ads }: Expected): { manifest: Manifest; problems: string[] } {
  const entries = entriesOf(aab);
  const manifestFile = entries.find(({ name }) => name === MANIFEST)?.read();
  if (!manifestFile) return { manifest: { permissions: [] }, problems: [`no ${MANIFEST}: not an app bundle`] };
  const manifest = parseManifest(manifestFile);
  const problems: string[] = [];

  if (manifest.packageName !== PACKAGE) problems.push(`the package is ${manifest.packageName}, not ${PACKAGE}`);
  if (manifest.versionCode !== versionCode) problems.push(`the version code is ${manifest.versionCode}, not ${versionCode}: Play refuses a number it has seen`);
  if (!(Number(manifest.targetSdk) >= MIN_TARGET_SDK)) problems.push(`targetSdkVersion is ${manifest.targetSdk}, under ${MIN_TARGET_SDK}`);
  problems.push(...UNWANTED_PERMISSIONS.filter((name) => manifest.permissions.includes(name)).map((name) => `it asks for ${name}`));

  const signed = certificateOf(entries);
  if (signed !== certificate) problems.push(signed ? `signed with another key (${signed})` : 'not signed');

  const tight = entries.filter(({ name, read }) => /\/lib\/(arm64-v8a|x86_64)\/.+\.so$/.test(name) && alignmentOf(read()) < PAGE_BYTES);
  if (tight.length > 0) problems.push(`does not open on a phone with pages of 16 KB: ${tight.map(({ name }) => name).join(', ')}`);

  const web = entries.filter(({ name }) => name.startsWith(WEB) && /\.(js|html)$/.test(name)).map(({ read }) => read().toString('utf8'));
  if (web.length === 0) problems.push(`nothing in ${WEB}: the app would open blank`);
  if (web.some((text) => text.includes('pagead2.googlesyndication.com'))) problems.push("the site's AdSense is in the app");
  const realUnits = new Set(web.flatMap((text) => text.match(/ca-app-pub-\d+\/\d+/g) ?? []).filter((unit) => !unit.startsWith(GOOGLE_SAMPLE_PUBLISHER)));
  const isTestApp = manifest.admobAppId?.startsWith(`${GOOGLE_SAMPLE_PUBLISHER}~`) === true;

  if (ads) {
    if (manifest.admobAppId !== ads.appId) problems.push(isTestApp ? "the AdMob app is Google's test one: the app would show no real ad" : 'the AdMob app is not ADMOB_APP_ID');
    if (!realUnits.has(ads.bannerUnit)) problems.push('the real banner is not in the JS: the app would serve test ads');
  } else {
    if (!isTestApp) problems.push("the AdMob app is not Google's test one: a test build takes only test ads");
    if (realUnits.size > 0) problems.push('a real ad unit is in the JS: a test build takes only test ads');
  }
  return { manifest, problems };
}
