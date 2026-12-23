// List pages that contain REAL painted images (XObject images), to map figures.
import fs from 'node:fs';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { resolvePdfPath } from './pdf-path.mjs';

const data = new Uint8Array(fs.readFileSync(resolvePdfPath()));
const doc = await getDocument({ data, useSystemFonts: true }).promise;
const [from, to] = [Number(process.argv[2] || 1), Number(process.argv[3] || doc.numPages)];
for (let pn = from; pn <= to; pn++) {
  const page = await doc.getPage(pn);
  const opList = await page.getOperatorList();
  let n = 0;
  for (const fn of opList.fnArray) {
    if (fn === OPS.paintImageXObject || fn === OPS.paintImageXObjectRepeat || fn === OPS.paintInlineImageXObject) n++;
  }
  if (n > 0) console.log(`p.${pn}: ${n} image paint(s)`);
}
