import { cp, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import orbitAsset from '../src/assets/security-orbit.png.asset.json';
import profileAsset from '../src/assets/profile-photo.jpeg.asset.json';

const assets = [orbitAsset, profileAsset];

// Run after `bun run build`. Supply the running preview or published origin.
const origin = process.argv[2] ?? 'http://localhost:8080';
const output = path.resolve('dist/github-pages');
await cp('dist/client', output, { recursive: true });
for (const asset of assets) {
  const response = await fetch(new URL(asset.url, origin));
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
    throw new Error(`Cannot download ${asset.original_filename}. Use an accessible running site as the first argument.`);
  }
  const imagePath = path.join(output, asset.url.slice(1));
  await mkdir(path.dirname(imagePath), { recursive: true });
  await writeFile(imagePath, new Uint8Array(await response.arrayBuffer()));
}
await writeFile(path.join(output, '.nojekyll'), '');
console.log('Standalone portfolio exported to dist/github-pages/. Host at the domain root.');
