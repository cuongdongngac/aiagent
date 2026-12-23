import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(rootDir, 'site');
const publicDir = path.join(siteDir, 'public');
const dataDir = path.join(siteDir, '.vitepress', 'data');
const catalogCsvPath = path.join(rootDir, 'FIG_CATALOG.csv');

fs.mkdirSync(dataDir, { recursive: true });

function sha256File(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function stripHtml(html) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+\n/g, '\n')
    .replace(/\n\s+/g, '\n')
    .trim();
}

function parseCaption(figcaptionHtml) {
  const raw = figcaptionHtml.trim();
  const parts = raw.split(/<br\s*\/?>/i).map((p) => stripHtml(p).trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { en: parts[0], vi: parts.slice(1).join(' ') };
  }
  return { en: parts[0] || '', vi: '' };
}

function inferFigCodeFromId(id) {
  // fig-1-2 -> 1.2, fig-1-2a -> 1.2A
  const m = id.match(/^fig-(\d+)-(\d+)([a-zA-Z]*)$/);
  if (m) {
    return `${m[1]}.${m[2]}${m[3].toUpperCase()}`;
  }
  return id.replace(/^fig-/, '').replace(/-/g, '.');
}

// Preserve manual no-label overrides from existing catalog if present
const existingNoLabel = new Set();
const catalogJsonPath = path.join(dataDir, 'fig-catalog.json');
if (fs.existsSync(catalogJsonPath)) {
  try {
    const prev = JSON.parse(fs.readFileSync(catalogJsonPath, 'utf8'));
    if (Array.isArray(prev)) {
      for (const item of prev) {
        if (item.viStatus === 'no-label' && item.id) {
          existingNoLabel.add(item.id);
        }
      }
    }
  } catch {
    // ignore malformed previous file
  }
}

const chapterDirs = fs
  .readdirSync(siteDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^ch\d+$/i.test(d.name))
  .map((d) => d.name)
  .sort();

const figuresByKey = {};
const catalog = [];

const figureRegex = /<figure\b([^>]*)>([\s\S]*?)<\/figure>/gi;

for (const chDir of chapterDirs) {
  const fullChDir = path.join(siteDir, chDir);
  const mdFiles = fs
    .readdirSync(fullChDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  for (const mdFile of mdFiles) {
    const fullMdPath = path.join(fullChDir, mdFile);
    const content = fs.readFileSync(fullMdPath, 'utf8');
    const slug = mdFile.replace(/\.md$/, '');
    const pageUrl = `/${chDir}/${slug}`;

    let match;
    while ((match = figureRegex.exec(content)) !== null) {
      const attrs = match[1];
      const inner = match[2];

      const idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      const dataFigsMatch = attrs.match(/\bdata-figs\s*=\s*["']([^"']+)["']/i);
      const noLabelAttr = /\bdata-no-label\s*=\s*["']true["']/i.test(attrs);
      const imgMatch = inner.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/i);
      const captionMatch = inner.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i);

      if (!imgMatch) continue;

      const srcEn = imgMatch[1].trim();
      const id = idMatch ? idMatch[1].trim() : path.basename(srcEn, path.extname(srcEn));
      const srcVi = srcEn.replace(/^\/figs\//, '/figs-vi/');

      const relEn = srcEn.replace(/^\//, '');
      const relVi = srcVi.replace(/^\//, '');
      const absEn = path.join(publicDir, relEn);
      const absVi = path.join(publicDir, relVi);

      // Auto-clone EN -> VI if VI missing and EN exists
      if (fs.existsSync(absEn) && !fs.existsSync(absVi)) {
        fs.mkdirSync(path.dirname(absVi), { recursive: true });
        fs.copyFileSync(absEn, absVi);
      }

      const hashEn = sha256File(absEn);
      const hashVi = sha256File(absVi);

      let viStatus = 'pending';
      if (!hashEn) {
        viStatus = 'missing';
      } else if (noLabelAttr || existingNoLabel.has(id)) {
        viStatus = 'no-label';
      } else if (hashVi && hashVi !== hashEn) {
        viStatus = 'localized';
      } else {
        viStatus = 'pending';
      }

      const caption = captionMatch ? parseCaption(captionMatch[1]) : { en: '', vi: '' };
      const figCodes = dataFigsMatch
        ? dataFigsMatch[1].trim().split(/[\s,]+/).filter(Boolean)
        : [inferFigCodeFromId(id)];

      const record = {
        id,
        chapter: chDir,
        pageUrl,
        figCodes,
        srcEn,
        srcVi,
        viStatus,
        captionEn: caption.en,
        captionVi: caption.vi,
        sha256En: hashEn,
        sha256Vi: hashVi,
      };

      catalog.push(record);

      for (const code of figCodes) {
        const normalized = code.trim().toUpperCase();
        figuresByKey[normalized] = {
          id,
          code: code.trim(),
          chapter: chDir,
          pageUrl,
          srcEn,
          srcVi,
          viStatus,
          captionEn: caption.en,
          captionVi: caption.vi,
        };
      }
    }
  }
}

const figsJson = {
  generatedAt: new Date().toISOString(),
  count: catalog.length,
  byCode: figuresByKey,
  byId: Object.fromEntries(catalog.map((c) => [c.id, c])),
};

fs.writeFileSync(path.join(dataDir, 'figs.json'), JSON.stringify(figsJson, null, 2) + '\n', 'utf8');
fs.writeFileSync(catalogJsonPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

const csvHeaders = [
  'ID',
  'Chapter',
  'Fig_Codes',
  'VI_Status',
  'EN_Path',
  'VI_Path',
  'Page_URL',
  'Caption_EN',
  'Caption_VI',
  'SHA256_EN',
  'SHA256_VI',
];

const csvRows = [csvHeaders.join(',')];
for (const item of catalog) {
  csvRows.push(
    [
      item.id,
      item.chapter,
      item.figCodes.join(' '),
      item.viStatus,
      `site/public${item.srcEn}`,
      `site/public${item.srcVi}`,
      item.pageUrl,
      item.captionEn,
      item.captionVi,
      item.sha256En || '',
      item.sha256Vi || '',
    ]
      .map(csvEscape)
      .join(',')
  );
}

// Write UTF-8 with BOM for Excel compatibility
fs.writeFileSync(catalogCsvPath, '\uFEFF' + csvRows.join('\r\n') + '\r\n', 'utf8');

const summary = catalog.reduce(
  (acc, item) => {
    acc[item.viStatus] = (acc[item.viStatus] || 0) + 1;
    return acc;
  },
  { localized: 0, pending: 0, 'no-label': 0, missing: 0 }
);

console.log(
  `[sync-figs] Synced ${catalog.length} figure(s): localized=${summary.localized}, pending=${summary.pending}, no-label=${summary['no-label']}, missing=${summary.missing}`
);
