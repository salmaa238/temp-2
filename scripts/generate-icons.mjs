import sharp from 'sharp';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const out = resolve(root, 'public/icons');

await mkdir(out, { recursive: true });
const any = await readFile(resolve(root, 'public/logo.svg'));
const maskable = await readFile(resolve(root, 'public/logo-maskable.svg'));

const targets = [
  { src: any, file: 'icon-192.png', size: 192 },
  { src: any, file: 'icon-512.png', size: 512 },
  { src: maskable, file: 'icon-maskable-192.png', size: 192 },
  { src: maskable, file: 'icon-maskable-512.png', size: 512 },
  { src: any, file: 'apple-touch-icon.png', size: 180 },
  { src: any, file: 'favicon-32.png', size: 32 },
  { src: any, file: 'favicon-16.png', size: 16 },
];

await Promise.all(targets.map(async ({ src, file, size }) => {
  const png = await sharp(src).resize(size, size).png().toBuffer();
  await writeFile(resolve(out, file), png);
  console.log(`✓ ${file} (${size}×${size})`);
}));

const fav = await sharp(any).resize(48, 48).png().toBuffer();
await writeFile(resolve(root, 'public/favicon.ico'), fav);
console.log('✓ favicon.ico');
console.log('Done.');
