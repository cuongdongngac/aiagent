// One-off: pages 1-2 of this PDF are blank, so render the title page (p.3)
// as site/public/figs/cover.jpg instead of the blank page 1.
import fs from 'node:fs';
import path from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { resolvePdfPath } from '../_tools/pdf-path.mjs';

const rootDir = path.resolve(import.meta.dirname, '..');
const pdfPath = resolvePdfPath();
const data = new Uint8Array(fs.readFileSync(pdfPath));
const doc = await getDocument({ data, useSystemFonts: true }).promise;
const page = await doc.getPage(3);
const vp = page.getViewport({ scale: 2.0 });
const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
const out = path.join(rootDir, 'site', 'public', 'figs', 'cover.jpg');
fs.writeFileSync(out, canvas.toBuffer('image/jpeg', 90));
console.log('wrote', out, `${Math.ceil(vp.width)}x${Math.ceil(vp.height)}`);
