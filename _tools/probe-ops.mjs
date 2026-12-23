import fs from 'node:fs';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
const names = Object.fromEntries(Object.entries(OPS).map(([k, v]) => [v, k]));
const pdfPath = process.argv[2];
const data = new Uint8Array(fs.readFileSync(pdfPath));
const doc = await getDocument({ data, useSystemFonts: true }).promise;
for (const pn of process.argv.slice(3).map(Number)) {
  const page = await doc.getPage(pn);
  const opList = await page.getOperatorList();
  const counts = {};
  for (const fn of opList.fnArray) {
    const n = names[fn] || fn;
    counts[n] = (counts[n] || 0) + 1;
  }
  console.log(`--- p.${pn} ---`);
  for (const [k, v] of Object.entries(counts).sort()) console.log(`  ${k}: ${v}`);
}
