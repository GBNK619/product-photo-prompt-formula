import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const entryText = `Formula: Studio product photo of [product + size] on [surface], [45-degree hero / straight-on] angle, 85mm lens at f/8, soft window light from left, white bounce card right, gentle shadow, [2-3 props max, same palette], clean [background color] seamless backdrop, sharp label text, photorealistic, 4:5 crop, no hands, no watermark, no extra text. Example: Studio product photo of a 50ml amber glass skincare jar on beige stone, 45-degree hero angle, 85mm lens at f/8, soft window light from left, white bounce card right, gentle shadow, two eucalyptus leaves and a cream towel, clean warm-cream seamless backdrop, sharp label text, photorealistic, 4:5 crop, no hands, no watermark, no extra text.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), 'out');
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, 'entry.txt');
writeFileSync(entryPath, entryText, 'utf8');

// Read-back validation: the file on disk must be byte-identical to the entry text.
const written = readFileSync(entryPath, 'utf8');
if (written !== entryText) {
  throw new Error('entry.txt read-back does not match the entry text');
}
