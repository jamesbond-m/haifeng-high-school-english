// The shared production domain is outside Vercel's Standard Protection.
// Only publish the application on the designated private preview branch.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function isStudyPreview(env) {
  return env.VERCEL_ENV === 'preview' && env.VERCEL_GIT_COMMIT_REF === 'study';
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = 'web-output';
  // Refuse a reused directory to prevent a previous build from leaking files.
  mkdirSync(out);
  if (!isStudyPreview(process.env)) {
    writeFileSync(out + '/404.html', '<!doctype html><meta name="robots" content="noindex"><title>404</title>');
    console.log('No learning content emitted outside the study preview.');
  } else {
    execFileSync('npm', ['run', 'build', '--', '--outDir', out], {
      stdio: 'inherit',
      env: {...process.env, VITE_PRIVATE_STUDY: '1'}
    });
    const atlas = JSON.parse(readFileSync(out + '/atlas/index.json', 'utf8'));
    if (atlas.id !== 'haifeng-hs-2025' || !atlas.count) throw Error('Unexpected atlas');
    console.log('Private study preview built:', atlas.count, 'words');
  }
}
