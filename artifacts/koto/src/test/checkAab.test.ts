import { X509Certificate } from 'node:crypto';
import { deflateRawSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { problemsOf, problemsOfAds, type RealAds } from '../../scripts/check-aab/aab';

const ADS: RealAds = { appId: 'ca-app-pub-1111111111111111~1111111111', bannerUnit: 'ca-app-pub-1111111111111111/2222222222' };
const TEST_APP = 'ca-app-pub-3940256099942544~3347511713';
const TEST_BANNER = 'ca-app-pub-3940256099942544/9214589741';
/** Made for this test, with a key nobody kept. */
const CERTIFICATE = Buffer.from(
  'MIIBdDCCARugAwIBAgIUe9VbCyiHpA6IhVr55H34VOFaZJowCgYIKoZIzj0EAwIwDzENMAsGA1UEAwwEdGVzdDAgFw0yNjEyMjYwNDQ1NThaGA8yMTI2MTIwMjA0NDU1OFowDzENMAsGA1UEAwwEdGVzdDBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABOI/JJ1BVVzzbvYx4dHsXBZvWy7+LbjVBW8HZClcpz4Q28FPJoN0BMdA7MiWBf0Jhj6OsIe5cCe3wv7K1+ApaeujUzBRMB0GA1UdDgQWBBRLTG3p8qIiaYa5kJaoH6nkFTBsFTAfBgNVHSMEGDAWgBRLTG3p8qIiaYa5kJaoH6nkFTBsFTAPBgNVHRMBAf8EBTADAQH/MAoGCCqGSM49BAMCA0cAMEQCICegQ/6SCgcY+DSir7iNpT5DOKvLBWp1BQ0x27kfWw5wAiAIQuL8n1HN8L02CVfAulpNnMpcLTgPl15kAmI8Vvvn+g==',
  'base64',
);
// --- a small bundle, written the way aapt2 and Gradle write one ---

function varint(value: number): Buffer {
  const bytes: number[] = [];
  for (; value > 127; value = Math.floor(value / 128)) bytes.push((value % 128) | 128);
  return Buffer.from([...bytes, value]);
}
const field = (number: number, body: Buffer | string) =>
  Buffer.concat([varint(number * 8 + 2), varint(Buffer.byteLength(body)), Buffer.from(body)]);
const integer = (number: number, value: number) => Buffer.concat([varint(number * 8), varint(value)]);

const attribute = (name: string, value: string) => field(4, Buffer.concat([field(2, name), field(3, value)]));
const compiledInteger = (name: string, value: number) =>
  field(4, Buffer.concat([field(2, name), field(6, field(7, integer(6, value)))]));
const element = (name: string, ...parts: Buffer[]) => field(1, Buffer.concat([field(3, name), ...parts]));
const child = (node: Buffer) => field(5, node);

type Parts = { packageName?: string; targetSdk?: Buffer; appId?: string; js?: string; signature?: Buffer; library?: Buffer; permission?: string };

/** What matters of a signature: the certificate among other sequences. */
const signature = (certificate: Buffer) => Buffer.concat([Buffer.from([0x30, 0x82, 0x7f, 0xff, 0x06, 0x01, 0x2a, 0xa0]), certificate, Buffer.from([0x31, 0x00])]);

/** A 64-bit library with one part that is not loaded and one that is, aligned to `align`. */
function library(align: number): Buffer {
  const elf = Buffer.alloc(64 + 2 * 56);
  elf.writeBigUInt64LE(64n, 0x20);
  elf.writeUInt16LE(56, 0x36);
  elf.writeUInt16LE(2, 0x38);
  elf.writeUInt32LE(6, 64);
  elf.writeBigUInt64LE(8n, 64 + 0x30);
  elf.writeUInt32LE(1, 120);
  elf.writeBigUInt64LE(BigInt(align), 120 + 0x30);
  return elf;
}

function manifest({ packageName = 'com.pingo.japones', targetSdk = attribute('targetSdkVersion', '36'), appId = ADS.appId, permission = 'android.permission.INTERNET' }: Parts): Buffer {
  const metaData = (name: string, value: string) => child(element('meta-data', attribute('name', name), attribute('value', value)));
  return element(
    'manifest',
    attribute('package', packageName),
    attribute('versionCode', '7'),
    attribute('versionName', '1.0.0'),
    child(element('uses-sdk', attribute('minSdkVersion', '24'), targetSdk)),
    child(element('uses-permission', attribute('name', permission))),
    child(element('application', metaData('other', 'x'), metaData('com.google.android.gms.ads.APPLICATION_ID', appId))),
  );
}

function zip(files: Record<string, Buffer>): Buffer {
  const locals: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = deflateRawSync(content);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(Buffer.byteLength(name), 26);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt16LE(Buffer.byteLength(name), 28);
    entry.writeUInt32LE(offset, 42);
    locals.push(local, Buffer.from(name), data);
    directory.push(entry, Buffer.from(name));
    offset += 30 + Buffer.byteLength(name) + data.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...directory, end]);
}

const aab = (parts: Parts = {}) =>
  zip({
    'BundleConfig.pb': Buffer.from('x'),
    'base/manifest/AndroidManifest.xml': manifest(parts),
    'base/assets/public/index.html': Buffer.from('<div id="root"></div>'),
    'base/assets/public/assets/index-abc.js': Buffer.from(parts.js ?? `const test="${TEST_BANNER}",real="${ADS.bannerUnit}"`),
    'base/lib/arm64-v8a/libapp.so': parts.library ?? library(16_384),
    'META-INF/UPLOAD.RSA': parts.signature ?? signature(CERTIFICATE),
  });
const EXPECTED = { versionCode: '7', certificate: new X509Certificate(CERTIFICATE).fingerprint256 };
const check = (parts: Parts = {}, ads: RealAds | null = ADS) => problemsOf(aab(parts), { ...EXPECTED, ads }).problems;
const JS_FOR_TESTS = `const test="${TEST_BANNER}"`;

describe('the check of a bundle for Play', () => {
  it('passes one with the real ads, which still carries the test banner as the fallback', () => {
    const { manifest: read, problems } = problemsOf(aab(), { ...EXPECTED, ads: ADS });
    expect(problems).toEqual([]);
    expect(read).toMatchObject({ packageName: 'com.pingo.japones', versionCode: '7', targetSdk: '36', admobAppId: ADS.appId });
  });

  it('passes one for the testers only with nothing real in it', () => {
    expect(check({ appId: TEST_APP, js: JS_FOR_TESTS }, null)).toEqual([]);
    expect(check({ appId: TEST_APP }, null)).toEqual(['a real ad unit is in the JS: a test build takes only test ads']);
    expect(check({ js: JS_FOR_TESTS }, null)).toEqual(["the AdMob app is not Google's test one: a test build takes only test ads"]);
  });

  it('fails one for production that would serve test ads', () => {
    expect(check({ appId: TEST_APP })).toEqual(["the AdMob app is Google's test one: the app would show no real ad"]);
    expect(check({ js: JS_FOR_TESTS })).toEqual(['the real banner is not in the JS: the app would serve test ads']);
  });

  it.each<[string, Parts, RegExp]>([
    ['another package', { packageName: 'com.pingo.japones.debug' }, /^the package is com\.pingo\.japones\.debug/],
    ['an old target, as text', { targetSdk: attribute('targetSdkVersion', '35') }, /^targetSdkVersion is 35/],
    ['an old target, compiled', { targetSdk: compiledInteger('targetSdkVersion', 35) }, /^targetSdkVersion is 35/],
    ['the exact alarm', { permission: 'android.permission.SCHEDULE_EXACT_ALARM' }, /^it asks for/],
    ['the exact alarm of a clock', { permission: 'android.permission.USE_EXACT_ALARM' }, /^it asks for/],
    ['no signature', { signature: Buffer.from('nothing') }, /^not signed$/],
    ['a library for smaller pages', { library: library(4096) }, /^does not open on a phone with pages of 16 KB/],
    ["the site's AdSense", { js: `"${ADS.bannerUnit}","https://pagead2.googlesyndication.com/x.js"` }, /^the site's AdSense/],
  ])('fails %s', (_what, parts, problem) => {
    const problems = check(parts);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(problem);
  });

  it('fails another key, a version code Play has seen, and a file that is not a bundle', () => {
    expect(problemsOf(aab(), { ...EXPECTED, certificate: 'AA:BB', ads: ADS }).problems.join()).toMatch(/^signed with another key/);
    expect(problemsOf(aab(), { ...EXPECTED, versionCode: '8', ads: ADS }).problems.join()).toMatch(/^the version code is 7, not 8/);
    expect(problemsOf(zip({ a: Buffer.from('x') }), { ...EXPECTED, ads: ADS }).problems.join()).toMatch(/not an app bundle/);
    expect(() => problemsOf(Buffer.from('not a zip'), { ...EXPECTED, ads: ADS })).toThrow(/not a zip/);
  });
});

describe('the check of the AdMob ids', () => {
  it('takes two ids of one account, and nothing else', () => {
    expect(problemsOfAds(ADS)).toEqual([]);
    expect(problemsOfAds({ appId: '', bannerUnit: '' })).toHaveLength(2);
    expect(problemsOfAds({ appId: TEST_APP, bannerUnit: TEST_BANNER })).toHaveLength(2);
    expect(problemsOfAds({ appId: ADS.bannerUnit, bannerUnit: ADS.appId })).toHaveLength(2);
    expect(problemsOfAds({ ...ADS, bannerUnit: 'ca-app-pub-2222222222222222/1' })).toEqual(['the AdMob app and the banner are of different accounts']);
  });
});
