// Shared helper: locate the book's source PDF.
// Priority: 1) CLI arg (node script.mjs "path/to/book.pdf")
//            2) the single *.pdf inside source-pdf/
//            3) the single *.pdf at repo root
// Throws a clear error when zero (or ambiguous) PDFs are found.
import fs from 'node:fs';
import path from 'node:path';

export const rootDir = path.resolve(import.meta.dirname, '..');

export function resolvePdfPath(cliArg) {
  if (cliArg) {
    const p = path.resolve(rootDir, cliArg);
    if (!fs.existsSync(p)) throw new Error(`PDF not found: ${p}`);
    return p;
  }
  const scan = (dir) =>
    fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.pdf'))
      : [];
  const inSource = scan(path.join(rootDir, 'source-pdf'));
  if (inSource.length === 1) return path.join(rootDir, 'source-pdf', inSource[0]);
  if (inSource.length > 1) {
    throw new Error(
      `Multiple PDFs in source-pdf/ (${inSource.join(', ')}). Keep ONE book PDF there, or pass the path explicitly: node ${path.basename(process.argv[1])} "source-pdf/<file>.pdf"`
    );
  }
  const atRoot = scan(rootDir);
  if (atRoot.length === 1) return path.join(rootDir, atRoot[0]);
  if (atRoot.length > 1) {
    throw new Error(
      `Multiple PDFs at repo root (${atRoot.join(', ')}). Move the book PDF into source-pdf/, or pass the path explicitly.`
    );
  }
  throw new Error(
    'No book PDF found. Copy the book PDF into source-pdf/ (or repo root), or pass it explicitly: node ' +
      `${path.basename(process.argv[1])} "source-pdf/<file>.pdf"`
  );
}
