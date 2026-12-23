// One-shot migration: rewrite every EN-only `#`/`##`/`###` heading in
// site/chXX/*.md into the bilingual span format enforced by check-site.mjs:
//
//   ## <span class="hh-en">English title</span> <span class="hh-vi">Tiêu đề Việt</span>
//
// and delete the obsolete <p class="chapter-subtitle-vi"> paragraphs (their VI
// text moved into the H1 span). Translations come from a JSON map of
// "L{level}|{english}" -> "vietnamese" (default: _work/tmp/vi-map.json).
// Usage: node _tools/apply-heading-vi.mjs [_work/tmp/vi-map.json]
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(rootDir, 'site');
const mapPath = path.resolve(rootDir, process.argv[2] || '_work/tmp/vi-map.json');
const viMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

const chapterDirs = fs
  .readdirSync(siteDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^ch\d+$/i.test(d.name))
  .map((d) => d.name)
  .sort();

let migrated = 0;
let subtitlesRemoved = 0;
const errors = [];

for (const chDir of chapterDirs) {
  const fullChDir = path.join(siteDir, chDir);
  const mdFiles = fs.readdirSync(fullChDir).filter((f) => f.endsWith('.md')).sort();
  for (const mdFile of mdFiles) {
    const relPath = `${chDir}/${mdFile}`;
    const absPath = path.join(fullChDir, mdFile);
    const lines = fs.readFileSync(absPath, 'utf8').split('\n');
    let start = 0;
    if (lines[0] === '---') {
      const end = lines.indexOf('---', 1);
      if (end > 0) start = end + 1;
    }
    let inFence = false;
    let changed = false;
    for (let i = start; i < lines.length; i++) {
      const ln = lines[i];
      if (/^[ \t]*```/.test(ln)) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      if (/^\s*<p class="chapter-subtitle-vi">.*<\/p>\s*$/.test(ln)) {
        lines[i] = '';
        subtitlesRemoved++;
        changed = true;
        continue;
      }
      const m = ln.match(/^(#{1,3})\s+(.+?)\s*$/);
      if (!m) continue;
      if (ln.includes('hh-en')) continue; // already migrated
      const key = `L${m[1].length}|${m[2]}`;
      const vi = viMap[key];
      if (!vi) {
        errors.push(`[Heading VI Missing] ${relPath}:${i + 1}: no map entry for ${key}`);
        continue;
      }
      lines[i] = `${m[1]} <span class="hh-en">${m[2]}</span> <span class="hh-vi">${vi}</span>`;
      migrated++;
      changed = true;
    }
    // Collapse blank lines left behind by removed subtitle paragraphs.
    if (changed) {
      const out = [];
      for (const ln of lines) {
        if (ln === '' && out.length > 0 && out[out.length - 1] === '') continue;
        out.push(ln);
      }
      fs.writeFileSync(absPath, out.join('\n'));
    }
  }
}

console.log(`[apply-heading-vi] migrated ${migrated} heading(s), removed ${subtitlesRemoved} subtitle paragraph(s).`);
if (errors.length) {
  for (const e of errors) console.error('  ERROR:', e);
  process.exit(1);
}
console.log('[apply-heading-vi] DONE.');
