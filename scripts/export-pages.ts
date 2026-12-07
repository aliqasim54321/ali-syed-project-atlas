import { cp, mkdir, writeFile, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import orbitAsset from '../src/assets/security-orbit.png.asset.json';
import profileAsset from '../src/assets/profile-photo.jpeg.asset.json';

// Run after `bun run build`. Copies the static client output and the portfolio images
// (kept in scripts/pages-assets/, since GitHub Pages cannot serve Lovable asset URLs).
const assets = [orbitAsset, profileAsset];
const output = path.resolve('dist/github-pages');
await rm(output, { recursive: true, force: true });
await cp('.output/public', output, { recursive: true });
for (const asset of assets) {
  const target = path.join(output, asset.url.slice(1));
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(path.resolve('scripts/pages-assets', asset.original_filename), target);
}
await copyFile(path.join(output, 'index.html'), path.join(output, '404.html'));
await writeFile(path.join(output, '.nojekyll'), '');
console.log('Static portfolio exported to dist/github-pages/.');
