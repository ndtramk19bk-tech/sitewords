// Renders the beaver mascot into the PWA icons (run: npm run icons).
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { beaverInner } from '../src/components/beaver.ts';

const out = new URL('../public/icons/', import.meta.url);
mkdirSync(out, { recursive: true });

// Concrete-grey tile, beaver centred inside the maskable safe zone, thin safety-orange band at the foot.
const svg = (size, pad) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#e9e7e2"/>
  <rect y="452" width="512" height="60" fill="#ff6a13"/>
  <g transform="translate(${pad} ${pad - 40}) scale(${(512 - pad * 2) / 120})">${beaverInner('happy', false)}</g>
</svg>`;

const jobs = [
  ['icon-512.png', 512, 76],
  ['icon-192.png', 192, 76],
  ['apple-touch-icon.png', 180, 62]
];
for (const [name, size, pad] of jobs) {
  await sharp(Buffer.from(svg(size, pad))).resize(size, size).png().toFile(new URL(name, out).pathname.replace(/^\/(\w:)/, '$1'));
  console.log('wrote', name);
}
writeFileSync(new URL('favicon.svg', out), svg(64, 40));
console.log('wrote favicon.svg');
