import { cp, mkdir, writeFile, copyFile, rm, access } from 'node:fs/promises';
import path from 'node:path';
import orbitAsset from '../src/assets/security-orbit.png.asset.json';
import profileAsset from '../src/assets/profile-photo.png.asset.json';

// Run after `bun run build`. Copies the static client output and the portfolio images
// (kept in scripts/pages-assets/, since GitHub Pages cannot serve Lovable asset URLs).
// The build writes the site to dist/client in the Lovable sandbox and to .output/public
// in a plain CI build, so use whichever folder exists.
const assets = [orbitAsset, profileAsset];
const candidates = ['dist/client', '.output/public'];
const output = path.resolve('dist/github-pages');

let source = '';
for (const candidate of candidates) {
  try {
    await access(candidate);
    source = candidate;
    break;
  } catch {
    // Not written by this build; try the next location.
  }
}
if (!source) {
  throw new Error(`No build output found: looked for ${candidates.join(' and ')}. Run "bun run build" first.`);
}

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
for (const asset of assets) {
  const target = path.join(output, asset.url.slice(1));
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(path.resolve('scripts/pages-assets', asset.original_filename), target);
}
await copyFile(path.join(output, 'index.html'), path.join(output, '404.html'));
await writeFile(path.join(output, '.nojekyll'), '');
console.log(`Static portfolio exported to dist/github-pages/ (from ${source}).`);
