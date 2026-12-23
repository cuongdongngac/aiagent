// Independent oracle: compare current EN wording vs committed git HEAD.
// Usage: node _work/verify-against-head.mjs [file...] (defaults to all site/ch*/*.md)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.join(import.meta.dirname, '..');

function wordsOf(block) {
  return block
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s{0,3}\d+\.\s+/gm, ' ')
    .replace(/^\s{0,3}[-*+]\s+/gm, ' ')
    .replace(/^\s*>\s?/gm, ' ')
    .replace(/(\*\*|__|`{1,3}|\*|_)/g, '')
    .replace(/#{1,6}\s*/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function enBlocksOf(text) {
  return [...text.matchAll(/<template #en>([\s\S]*?)<\/template>/g)].map((m) =>
    wordsOf(m[1]).join(' ')
  );
}

let files = process.argv.slice(2);
if (!files.length) {
  files = fs
    .readdirSync(path.join(root, 'site'))
    .filter((d) => /^ch\d\d$/.test(d))
    .sort()
    .flatMap((d) =>
      fs
        .readdirSync(path.join(root, 'site', d))
        .filter((f) => f.endsWith('.md'))
        .map((f) => `site/${d}/${f}`)
    );
}

let fail = 0;
for (const f of files) {
  const head = execFileSync('git', ['show', `HEAD:${f}`], { cwd: root, encoding: 'utf8' });
  const now = fs.readFileSync(path.join(root, f), 'utf8');
  const a = enBlocksOf(head);
  const b = enBlocksOf(now);
  const same = a.length === b.length && a.every((x, i) => x === b[i]);
  console.log(`${same ? 'OK  ' : 'FAIL'} ${f} (${b.length} blocks)`);
  if (!same) {
    fail++;
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i] !== b[i]) {
        const aw = (a[i] || '').split(' ');
        const bw = (b[i] || '').split(' ');
        let k = 0;
        while (k < Math.min(aw.length, bw.length) && aw[k] === bw[k]) k++;
        console.log(`  block #${i + 1}: head[${aw.length}] vs now[${bw.length}]`);
        console.log(`    head: ...${aw.slice(Math.max(0, k - 4), k + 6).join(' ')}...`);
        console.log(`    now : ...${bw.slice(Math.max(0, k - 4), k + 6).join(' ')}...`);
      }
    }
  }
}
process.exit(fail ? 1 : 0);
