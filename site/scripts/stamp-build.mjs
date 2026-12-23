// Stamp the production build with a unique id so installed PWAs detect new
// deploys. Runs after `vitepress build` (see package.json "build"):
//   1. replaces every __BUILD_ID__ placeholder in dist/sw.js, so the Service
//      Worker bytes change on every deploy and the browser fires `updatefound`;
//   2. writes dist/version.json, which the page polls (network-only, never
//      cached) to notice a new deploy even between SW update checks.
// Usage: node scripts/stamp-build.mjs [--dist <dir>] [--build-id <id>]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const PLACEHOLDER = '__BUILD_ID__';
export const VERSION_FILE = 'version.json';
export const SW_FILE = 'sw.js';

export function resolveBuildId() {
  try {
    const sha = execFileSync('git', ['rev-parse', '--short=12', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^[0-9a-f]{4,40}$/.test(sha)) {
      return `${sha}-${Date.now().toString(36)}`;
    }
  } catch {
    /* not a git checkout, or git unavailable — fall through to timestamp id */
  }
  return `local-${Date.now().toString(36)}`;
}

export function stampBuild(distDir, buildId = resolveBuildId()) {
  const swPath = path.join(distDir, SW_FILE);
  if (!fs.existsSync(swPath)) {
    throw new Error(`[stamp-build] missing ${swPath} — run vitepress build first.`);
  }
  const sw = fs.readFileSync(swPath, 'utf8');
  if (!sw.includes(PLACEHOLDER)) {
    throw new Error(`[stamp-build] placeholder ${PLACEHOLDER} not found in ${swPath}.`);
  }
  fs.writeFileSync(swPath, sw.split(PLACEHOLDER).join(buildId));
  const payload = { buildId, builtAt: new Date().toISOString() };
  fs.writeFileSync(path.join(distDir, VERSION_FILE), `${JSON.stringify(payload)}\n`);
  return payload;
}

function argValue(argv, name) {
  const i = argv.indexOf(name);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : null;
}

const invokedAsMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedAsMain) {
  const distDir = path.resolve(
    here,
    '..',
    argValue(process.argv.slice(2), '--dist') || '.vitepress/dist'
  );
  const buildId = argValue(process.argv.slice(2), '--build-id') || resolveBuildId();
  const payload = stampBuild(distDir, buildId);
  console.log(`[stamp-build] stamped ${distDir} with buildId=${payload.buildId}`);
}
