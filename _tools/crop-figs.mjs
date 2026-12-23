// Crop figure images from PDF pages by locating the largest embedded image
// XObject on each page (via operator-list CTM tracking), then cropping the
// scale-2.0 page render to that box. Compliant with BILINGUAL_BOOK_RULE §3:
// figures keep original labels because we crop the full render.
// Usage: node _tools/crop-figs.mjs _work/fig-crop-ch01.json
// Spec: [{ "code": "1.1", "page": 10, "out": "site/public/figs/ch01/fig-1-1.jpg" }]
import fs from 'node:fs';
import path from 'node:path';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { resolvePdfPath } from './pdf-path.mjs';

const rootDir = path.resolve(import.meta.dirname, '..');
const specPath = path.resolve(rootDir, process.argv[2]);
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const pdfPath = resolvePdfPath();
const SCALE = 2.0;
const PAD_PT = 10;

const data = new Uint8Array(fs.readFileSync(pdfPath));
const doc = await getDocument({ data, useSystemFonts: true }).promise;

function mul(a, b) {
  return [
    a[0] * b[0] + a[2] * b[1],
    a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3],
    a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4],
    a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

const crops = [];
for (const item of spec) {
  const page = await doc.getPage(item.page);
  const vp1 = page.getViewport({ scale: 1.0 });
  const opList = await page.getOperatorList();
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  let best = null;
  for (let i = 0; i < opList.fnArray.length; i++) {
    const fn = opList.fnArray[i];
    const args = opList.argsArray[i];
    if (fn === OPS.save) stack.push(ctm.slice());
    else if (fn === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0];
    else if (fn === OPS.transform) ctm = mul(ctm, args);
    else if (fn === OPS.paintImageXObject || fn === OPS.paintImageXObjectRepeat) {
      const [a, b, c, d, e, f] = ctm;
      const area = Math.abs(a * d - b * c);
      if (!best || area > best.area) best = { area, ctm: ctm.slice() };
    }
  }
  if (!best) {
    console.warn(`[crop] p.${item.page}: no image found, skipping ${item.code}`);
    continue;
  }
  const [a, b, c, d, e, f] = best.ctm;
  const xs = [e, e + a, e + c, e + a + c];
  const ys = [f, f + b, f + d, f + b + d];
  const x0 = Math.max(0, Math.min(...xs) - PAD_PT);
  const x1 = Math.min(vp1.width, Math.max(...xs) + PAD_PT);
  // PDF y-up -> viewport y-down
  const yTopPt = vp1.height - Math.max(...ys) - PAD_PT;
  const yBotPt = vp1.height - Math.min(...ys) + PAD_PT;
  const y0 = Math.max(0, yTopPt);
  const y1 = Math.min(vp1.height, yBotPt);

  const vp = page.getViewport({ scale: SCALE });
  const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
  const sx = Math.round(x0 * SCALE);
  const sy = Math.round(y0 * SCALE);
  const sw = Math.round((x1 - x0) * SCALE);
  const sh = Math.round((y1 - y0) * SCALE);
  const crop = createCanvas(sw, sh);
  crop.getContext('2d').drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
  const outPath = path.resolve(rootDir, item.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const buf = crop.toBuffer('image/jpeg', 88);
  fs.writeFileSync(outPath, buf);
  console.log(`[crop] Fig ${item.code} p.${item.page} -> ${item.out} (${sw}x${sh})`);
  crops.push({ code: item.code, canvas: crop });
}

// Verify sheet: stack crops with labels for eyeball review.
if (crops.length) {
  const GAP = 24;
  const LABEL = 30;
  const W = Math.max(...crops.map((c) => c.canvas.width)) + GAP * 2;
  const H = crops.reduce((s, c) => s + c.canvas.height + LABEL + GAP, GAP);
  const sheet = createCanvas(W, H);
  const ctx = sheet.getContext('2d');
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, W, H);
  let y = GAP;
  for (const c of crops) {
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 20px sans-serif';
    ctx.fillText(`Fig. ${c.code}`, GAP, y + 22);
    y += LABEL;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(GAP, y, c.canvas.width, c.canvas.height);
    ctx.drawImage(c.canvas, GAP, y);
    y += c.canvas.height + GAP;
  }
  const sheetPath = path.join(rootDir, '_work', `verify-${path.basename(specPath, '.json')}.jpg`);
  fs.writeFileSync(sheetPath, sheet.toBuffer('image/jpeg', 85));
  console.log(`[crop] verify sheet -> ${path.relative(rootDir, sheetPath)}`);
}
