// Checks a bundle before anyone uploads it to Play (see problemsOf in aab.ts). The release workflow runs it; by hand:
//
//   node scripts/check-aab/check-aab.mjs --ads real                                    only the two AdMob ids
//   node scripts/check-aab/check-aab.mjs --ads test|real --version-code <n> --certificate <SHA-256> <file.aab>
//
// With `--ads real` the ids come from ADMOB_APP_ID and VITE_ADMOB_BANNER_UNIT. It prints neither. Exits 1 on any problem.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { problemsOf, problemsOfAds } from './aab.ts';

const { values, positionals: [file] } = parseArgs({
  allowPositionals: true,
  options: { ads: { type: 'string' }, 'version-code': { type: 'string' }, certificate: { type: 'string' } },
});
if (!['test', 'real'].includes(values.ads) || (file ? !values['version-code'] || !values.certificate : values.ads === 'test')) {
  console.error('usage: check-aab.mjs --ads test|real --version-code <n> --certificate <SHA-256> <file.aab>\n       check-aab.mjs --ads real');
  process.exit(2);
}

const ads = values.ads === 'real' ? { appId: process.env.ADMOB_APP_ID ?? '', bannerUnit: process.env.VITE_ADMOB_BANNER_UNIT ?? '' } : null;
const problems = ads ? problemsOfAds(ads) : [];

if (file && problems.length === 0) {
  const result = problemsOf(readFileSync(file), { versionCode: values['version-code'], certificate: values.certificate, ads });
  problems.push(...result.problems);
  const { packageName, versionName, versionCode, targetSdk } = result.manifest;
  console.log(`${packageName} ${versionName} (${versionCode}), targetSdkVersion ${targetSdk}, ${values.ads} ads`);
}

for (const problem of problems) console.log(`FAIL ${problem}`);
if (problems.length > 0) process.exit(1);
console.log(file ? 'ok   the bundle passes' : 'ok   the two AdMob ids look right');
