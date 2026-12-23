// One-off helper: render one PDF page to a PNG for visual reading.
// Usage: node _tools/render-page.mjs 45 [scale]
import fs from 'node:fs';
import path from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { resolvePdfPath } from './pdf-path.mjs';

const rootDir = path.resolve(import.meta.dirname, '..');
const pageNum = Number(process.argv[2]);
const scale = Number(process.argv[3] || 1.5);
const data = new Uint8Array(fs.readFileSync(resolvePdfPath()));
const doc = await getDocument({ data, useSystemFonts: true }).promise;
const page = await doc.getPage(pageNum);
const vp = page.getViewport({ scale });
const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
const out = path.join(rootDir, '_work', `page-${pageNum}.png`);
fs.writeFileSync(out, canvas.toBuffer('image/png'));
console.log('wrote', out);
