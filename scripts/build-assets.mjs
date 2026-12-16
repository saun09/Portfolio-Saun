// Generates public/og.png, public/favicon-32.png and public/apple-touch-icon.png.
// Run with: npm run assets   (only needed when the photo, name or favicon change)
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';
import { chrome } from './chrome.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => resolve(root, 'public', f);

const svg = readFileSync(pub('favicon.svg'));
await sharp(svg, { density: 400 }).resize(32, 32).png().toFile(pub('favicon-32.png'));
await sharp(svg, { density: 400 }).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));
console.log('✓ favicon-32.png, apple-touch-icon.png');

chrome([
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=3000',
  '--allow-file-access-from-files',
  `--screenshot=${pub('og.png')}`,
  pathToFileURL(resolve(root, 'scripts/og.html')).href,
]);
writeFileSync(pub('og.png'), await sharp(pub('og.png')).png({ compressionLevel: 9 }).toBuffer());
console.log('✓ og.png');
