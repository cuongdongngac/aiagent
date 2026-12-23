// Split _work/text/book-full.txt into per-chapter files (_work/chapters/chXX.txt).
// The chapter map lives in _work/book-map.json (copied from _work/book-map.TEMPLATE.json
// and filled in by the AI agent after scanning the PDF outline / H1 headings).
// Usage: node _tools/split-chapters.mjs
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const mapPath = path.join(rootDir, '_work', 'book-map.json');
if (!fs.existsSync(mapPath)) {
  throw new Error(
    'Missing _work/book-map.json. Copy _work/book-map.TEMPLATE.json to _work/book-map.json and fill in the chapter markers first.'
  );
}
const { markers, trimEnd } = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
if (!Array.isArray(markers) || markers.length === 0) {
  throw new Error('_work/book-map.json must contain a non-empty "markers" array.');
}

const fullText = fs.readFileSync(path.join(rootDir, '_work', 'text', 'book-full.txt'), 'utf8');
const outDir = path.join(rootDir, '_work', 'chapters');
fs.mkdirSync(outDir, { recursive: true });

const indices = markers.map((m) => {
  const idx = fullText.indexOf(m.start);
  if (idx === -1) {
    throw new Error(`Could not find marker for ${m.id}: ${m.start}`);
  }
  return { ...m, idx };
});

for (let i = 0; i < indices.length; i++) {
  const cur = indices[i];
  const end = i + 1 < indices.length ? indices[i + 1].idx : fullText.length;
  let slice = fullText.slice(cur.idx, end).trim();
  // Optional: trim trailing end-of-book matter (review/QR notes) on the last chapter.
  if (trimEnd && i === indices.length - 1) {
    const endMarker = slice.indexOf(trimEnd);
    if (endMarker !== -1) {
      slice = slice.slice(0, endMarker).trim();
    }
  }
  const outPath = path.join(outDir, `${cur.id}.txt`);
  fs.writeFileSync(outPath, slice + '\n', 'utf8');
  const lineCount = slice.split('\n').length;
  console.log(`${cur.id} (${cur.slug}): ${lineCount} lines, ${slice.length} chars`);
}
