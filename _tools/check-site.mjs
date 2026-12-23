import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(rootDir, 'site');
const publicDir = path.join(siteDir, 'public');
const figsJsonPath = path.join(siteDir, '.vitepress', 'data', 'figs.json');

const errors = [];
const warnings = [];

if (!fs.existsSync(figsJsonPath)) {
  errors.push('Missing site/.vitepress/data/figs.json — run sync-figs first.');
}

const figsData = fs.existsSync(figsJsonPath)
  ? JSON.parse(fs.readFileSync(figsJsonPath, 'utf8'))
  : { byCode: {}, byId: {} };

// 1. Check all catalog images exist
for (const [id, fig] of Object.entries(figsData.byId || {})) {
  const absEn = path.join(publicDir, fig.srcEn.replace(/^\//, ''));
  const absVi = path.join(publicDir, fig.srcVi.replace(/^\//, ''));
  if (!fs.existsSync(absEn)) {
    errors.push(`[Image Missing EN] ${id}: ${fig.srcEn}`);
  }
  if (!fs.existsSync(absVi)) {
    errors.push(`[Image Missing VI] ${id}: ${fig.srcVi}`);
  }
}

function stripFencedCode(md) {
  // Only treat ``` at the start of a line (up to leading whitespace) as a
  // fence delimiter, mirroring Markdown semantics. Triple backticks inside a
  // line (e.g. literary ``` in code output or prose) must not toggle pairing.
  const lines = md.split('\n');
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^[ \t]*```/.test(lines[i])) {
      inFence = !inFence;
      lines[i] = ' '.repeat(lines[i].length);
    } else if (inFence) {
      lines[i] = ' '.repeat(lines[i].length);
    }
  }
  return lines.join('\n');
}

function stripInlineCode(md) {
  return md.replace(/`[^`\n]+`/g, (m) => ' '.repeat(m.length));
}

function stripFrontmatter(md) {
  const lines = md.split('\n');
  if (lines[0].trim() !== '---') return md;
  const end = lines.findIndex((ln, i) => i > 0 && ln.trim() === '---');
  if (end < 0) return md;
  return lines.slice(end + 1).join('\n');
}

// 0. Check every sidebar/doc link in config resolves to a real page
{
  const configSrc = fs.readFileSync(path.join(siteDir, '.vitepress', 'config.mts'), 'utf8');
  const linkRegex = /link:\s*['"]([^'"]+)['"]/g;
  let lm;
  const seenLinks = new Set();
  while ((lm = linkRegex.exec(configSrc)) !== null) {
    const link = lm[1];
    if (!link.startsWith('/') || seenLinks.has(link)) continue;
    seenLinks.add(link);
    const clean = link.split('#')[0].replace(/\/$/, '');
    const candidates = [
      path.join(siteDir, `${clean}.md`),
      path.join(siteDir, clean, 'index.md'),
      clean === '' ? path.join(siteDir, 'index.md') : null,
    ].filter(Boolean);
    if (!candidates.some((c) => fs.existsSync(c))) {
      errors.push(`[Dead Sidebar Link] config.mts: link "${link}" has no matching .md file`);
    }
  }
}

const chapterDirs = fs
  .readdirSync(siteDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^ch\d+$/i.test(d.name))
  .map((d) => d.name)
  .sort();

let checkedFiles = 0;
let totalParallels = 0;
let totalFigRefs = 0;

for (const chDir of chapterDirs) {
  const fullChDir = path.join(siteDir, chDir);
  const mdFiles = fs
    .readdirSync(fullChDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  for (const mdFile of mdFiles) {
    checkedFiles++;
    const relPath = `${chDir}/${mdFile}`;
    const raw = fs.readFileSync(path.join(fullChDir, mdFile), 'utf8');
    const noCode = stripInlineCode(stripFencedCode(raw));

    // 2. Check <Parallel> balance
    const openParallels = (noCode.match(/<Parallel\b[^>]*>/g) || []).length;
    const closeParallels = (noCode.match(/<\/Parallel>/g) || []).length;
    const enSlots = (noCode.match(/<template\s+#en\s*>/g) || []).length;
    const viSlots = (noCode.match(/<template\s+#vi\s*>/g) || []).length;

    totalParallels += openParallels;

    if (openParallels !== closeParallels) {
      errors.push(
        `[Parallel Unbalanced] ${relPath}: <Parallel>=${openParallels}, </Parallel>=${closeParallels}`
      );
    }
    if (openParallels !== enSlots || openParallels !== viSlots) {
      errors.push(
        `[Parallel Slots Mismatch] ${relPath}: <Parallel>=${openParallels}, #en=${enSlots}, #vi=${viSlots}`
      );
    }

    // 3. Check <FigRef figs="..."> matches figs.json
    const figRefRegex = /<FigRef\b[^>]*\bfigs\s*=\s*["']([^"']+)["'][^>]*>/gi;
    let m;
    while ((m = figRefRegex.exec(noCode)) !== null) {
      totalFigRefs++;
      const codes = m[1].trim().split(/[\s,]+/).filter(Boolean);
      for (const code of codes) {
        const key = code.toUpperCase();
        if (!figsData.byCode[key]) {
          errors.push(`[FigRef Unknown] ${relPath}: figs="${code}" not found in figs.json`);
        }
      }
    }

    // 4. Check LaTeX $$ balance and \begin / \end matching
    const displayMathDelims = (noCode.match(/(?<!\\)\$\$/g) || []).length;
    if (displayMathDelims % 2 !== 0) {
      errors.push(`[Math $$ Unbalanced] ${relPath}: found ${displayMathDelims} "$$" delimiters`);
    }

    const noDisplayMath = noCode.replace(/(?<!\\)\$\$[\s\S]*?(?<!\\)\$\$/g, '');
    const inlineMathDelims = (noDisplayMath.match(/(?<!\\)\$/g) || []).length;
    if (inlineMathDelims % 2 !== 0) {
      warnings.push(
        `[Math $ Unbalanced] ${relPath}: found ${inlineMathDelims} unescaped "$" (check if currency needs \\$)`
      );
    }

    const beginEnvs = [...noCode.matchAll(/\\begin\{([^}]+)\}/g)].map((x) => x[1]);
    const endEnvs = [...noCode.matchAll(/\\end\{([^}]+)\}/g)].map((x) => x[1]);
    if (beginEnvs.length !== endEnvs.length) {
      errors.push(
        `[LaTeX Env Mismatch] ${relPath}: \\begin=${beginEnvs.length}, \\end=${endEnvs.length}`
      );
    }

    // 5. Check headings are bilingual (hh-en + hh-vi spans) and the obsolete
    // chapter-subtitle-vi paragraphs are gone
    if (noCode.includes('chapter-subtitle-vi')) {
      errors.push(`[Subtitle Leftover] ${relPath}: chapter-subtitle-vi must move into the H1 spans`);
    }
    const bodyLines = stripInlineCode(stripFencedCode(stripFrontmatter(raw))).split('\n');
    let totalHeadings = 0;
    bodyLines.forEach((ln, idx) => {
      const hm = ln.match(/^(#{1,3})\s+(.+?)\s*$/);
      if (!hm) return;
      totalHeadings++;
      if (!hm[2].includes('class="hh-en"') || !hm[2].includes('class="hh-vi"')) {
        errors.push(
          `[Heading Not Bilingual] ${relPath}:${idx + 1}: ${hm[1]} headings need hh-en + hh-vi spans`
        );
      }
    });
    if (totalHeadings === 0) {
      warnings.push(`[No Headings] ${relPath}: no #/##/### headings found`);
    }
  }
}

// 6. Check site/index.md headings are bilingual and have no section-subtitle-vi leftovers
{
  const indexPath = path.join(siteDir, 'index.md');
  if (fs.existsSync(indexPath)) {
    const indexRaw = fs.readFileSync(indexPath, 'utf8');
    const indexBody = stripInlineCode(stripFencedCode(stripFrontmatter(indexRaw)));
    if (indexBody.includes('section-subtitle-vi')) {
      errors.push('[Subtitle Leftover] index.md: section-subtitle-vi must move into hh-en/hh-vi spans');
    }
    const htmlHeadingRe = /<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
    let hm;
    while ((hm = htmlHeadingRe.exec(indexBody)) !== null) {
      if (!hm[2].includes('class="hh-en"') || !hm[2].includes('class="hh-vi"')) {
        errors.push(`[Heading Not Bilingual] index.md: <h${hm[1]}> needs hh-en + hh-vi spans`);
      }
    }
  }
}

console.log(
  `[check-site] Checked ${checkedFiles} chapter file(s), ${totalParallels} <Parallel> block(s), ${totalFigRefs} <FigRef> reference(s), ${Object.keys(figsData.byId || {}).length} figure(s).`
);

if (warnings.length) {
  console.warn('\nWarnings:');
  for (const w of warnings) console.warn('  WARN:', w);
}

if (errors.length) {
  console.error('\nErrors:');
  for (const e of errors) console.error('  ERROR:', e);
  process.exit(1);
}

console.log('[check-site] ALL CHECKS PASSED.');
