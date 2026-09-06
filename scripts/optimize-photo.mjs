/**
 * Shrink a portrait for the hero.
 *
 *   node scripts/optimize-photo.mjs <input> [outputName]
 *
 * The hero renders the photo at roughly 460 CSS px wide, so 1000 px covers
 * a 2x display with room to spare. A straight-off-the-phone JPEG is usually
 * 3-4 MB; this lands it around 200 KB with no visible loss.
 */
import sharp from 'sharp';
import { basename } from 'node:path';

const [input, outputName = 'vishal-hero.jpg'] = process.argv.slice(2);

if (!input) {
  console.error('Usage: node scripts/optimize-photo.mjs <input> [outputName]');
  process.exit(1);
}

const target = `src/assets/${outputName}`;
const before = await sharp(input).metadata();

const result = await sharp(input)
  .resize({ width: 1000, withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(target);

console.log(`${basename(input)}  ${before.width}x${before.height}`);
console.log(`${target}  ${result.width}x${result.height}  ${(result.size / 1024).toFixed(0)} KB`);
console.log('\nIf the crop sits wrong, adjust object-[center_18%] in src/components/Hero.tsx.');
