// Focused test for the PWA auto-update helpers used by PwaInstall.vue.
// Convention mirrors check-site.mjs: plain node script, non-zero exit on failure.
// Run: npm --prefix site run test
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  MOBILE_QUERY,
  RELOAD_GUARD_KEY,
  RELOAD_GUARD_MS,
  VERSION_URL,
  consumeReloadGuard,
  fetchRemoteBuildId,
  isMobileViewport,
  isNewBuildId,
} from '../site/.vitepress/theme/composables/pwaUpdate.mjs';
import { PLACEHOLDER, stampBuild } from '../site/scripts/stamp-build.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(here, '..');

function makeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
  };
}

let passed = 0;
async function check(name, fn) {
  await fn();
  passed += 1;
  console.log(`[test-pwa-update] ok - ${name}`);
}

// --- isMobileViewport: auto-apply updates only on mobile -------------------
await check('pins the mobile breakpoint to the 960px project breakpoint', () => {
  let seenQuery = '';
  const result = isMobileViewport((q) => {
    seenQuery = q;
    return { matches: true };
  });
  assert.equal(result, true);
  assert.equal(seenQuery, '(max-width: 959px)');
  assert.equal(MOBILE_QUERY, '(max-width: 959px)');
});

await check('returns false on desktop viewports', () => {
  assert.equal(
    isMobileViewport(() => ({ matches: false })),
    false
  );
});

await check('returns false when matchMedia throws', () => {
  assert.equal(
    isMobileViewport(() => {
      throw new Error('no matchMedia');
    }),
    false
  );
});

await check('returns false without a matcher outside the browser', () => {
  assert.equal(isMobileViewport(undefined), false);
});

// --- consumeReloadGuard: exactly one auto-reload per update ----------------
await check('allows the first reload and stamps the guard', () => {
  const storage = makeStorage();
  assert.equal(consumeReloadGuard(storage, 1_000_000), true);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1000000');
  assert.equal(RELOAD_GUARD_MS, 10_000);
});

await check('blocks a second reload inside the guard window', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: '1000000' });
  assert.equal(consumeReloadGuard(storage, 1_000_000 + 9_999), false);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1000000');
});

await check('allows a reload once the guard window expires', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: '1000000' });
  assert.equal(consumeReloadGuard(storage, 1_000_000 + 10_000), true);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1010000');
});

await check('treats a corrupt guard value as expired', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: 'not-a-number' });
  assert.equal(consumeReloadGuard(storage, 2_000_000), true);
});

await check('proceeds when storage is unavailable', () => {
  const throwing = {
    getItem: () => {
      throw new Error('denied');
    },
    setItem: () => {
      throw new Error('denied');
    },
  };
  assert.equal(consumeReloadGuard(throwing, 3_000_000), true);
});

// --- isNewBuildId: version-stamp comparison --------------------------------
await check('detects a changed build id as a new deploy', () => {
  assert.equal(VERSION_URL, '/version.json');
  assert.equal(isNewBuildId('abc-1', 'def-2'), true);
});

await check('ignores identical or blank build ids', () => {
  assert.equal(isNewBuildId('abc-1', 'abc-1'), false);
  assert.equal(isNewBuildId('', 'def-2'), false);
  assert.equal(isNewBuildId('abc-1', ''), false);
  assert.equal(isNewBuildId(null, 'def-2'), false);
  assert.equal(isNewBuildId('abc-1', null), false);
  assert.equal(isNewBuildId(undefined, undefined), false);
});

// --- fetchRemoteBuildId: network-tolerant stamp polling --------------------
function stubFetch({ ok = true, json = async () => ({ buildId: 'remote-1' }), throws = false } = {}) {
  return async (url, init) => {
    assert.equal(url, '/version.json');
    assert.deepEqual(init, { cache: 'no-store' });
    if (throws) throw new Error('offline');
    return { ok, json };
  };
}

await check('reads the remote build id from version.json', async () => {
  assert.equal(await fetchRemoteBuildId(stubFetch()), 'remote-1');
});

await check('returns null on HTTP errors, malformed payloads, or no fetch', async () => {
  assert.equal(await fetchRemoteBuildId(stubFetch({ ok: false })), null);
  assert.equal(await fetchRemoteBuildId(stubFetch({ json: async () => ({}) })), null);
  assert.equal(await fetchRemoteBuildId(stubFetch({ json: async () => ({ buildId: 42 }) })), null);
  assert.equal(
    await fetchRemoteBuildId(stubFetch({ json: async () => { throw new Error('bad json'); } })),
    null
  );
  assert.equal(await fetchRemoteBuildId(stubFetch({ throws: true })), null);
  assert.equal(await fetchRemoteBuildId(null), null);
});

// --- stamp-build: every production build gets a unique id ------------------
await check('stamps sw.js and writes a matching version.json', () => {
  const fixtureDir = path.join(here, '.tmp-stamp-test');
  try {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
    fs.mkdirSync(fixtureDir, { recursive: true });
    fs.writeFileSync(path.join(fixtureDir, 'sw.js'), `const BUILD_ID = '${PLACEHOLDER}';\n`);
    const payload = stampBuild(fixtureDir, 'test-build-9');
    assert.equal(payload.buildId, 'test-build-9');
    assert.match(payload.builtAt, /^\d{4}-\d{2}-\d{2}T/);
    const stamped = fs.readFileSync(path.join(fixtureDir, 'sw.js'), 'utf8');
    assert.ok(!stamped.includes(PLACEHOLDER));
    assert.ok(stamped.includes('test-build-9'));
    const versionFile = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'version.json'), 'utf8'));
    assert.equal(versionFile.buildId, 'test-build-9');
  } finally {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
  }
});

await check('refuses to stamp a sw.js without the placeholder', () => {
  const fixtureDir = path.join(here, '.tmp-stamp-test');
  try {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
    fs.mkdirSync(fixtureDir, { recursive: true });
    fs.writeFileSync(path.join(fixtureDir, 'sw.js'), 'const x = 1;\n');
    assert.throws(() => stampBuild(fixtureDir, 'nope'), /placeholder/);
  } finally {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
  }
});

// --- static wiring: source files must keep the update chain intact ---------
await check('wires the version stamp through sw.js, component, build, and hosting', () => {
  const sw = fs.readFileSync(path.join(rootDir, 'site/public/sw.js'), 'utf8');
  assert.ok(sw.includes(PLACEHOLDER), 'sw.js must keep the __BUILD_ID__ placeholder');
  assert.ok(sw.includes("url.pathname === '/version.json'"), 'sw.js must bypass version.json');

  const component = fs.readFileSync(
    path.join(rootDir, 'site/.vitepress/theme/components/PwaInstall.vue'),
    'utf8'
  );
  assert.ok(component.includes('pollVersionStamp'), 'PwaInstall.vue must poll the version stamp');

  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'site/package.json'), 'utf8'));
  assert.ok(
    String(pkg.scripts.build).includes('stamp-build'),
    'site build must run scripts/stamp-build.mjs'
  );

  const vercel = JSON.parse(fs.readFileSync(path.join(rootDir, 'site/vercel.json'), 'utf8'));
  const versionHeaders = (vercel.headers || []).find((h) => h.source === '/version.json');
  assert.ok(versionHeaders, 'vercel.json must send no-cache headers for /version.json');
});

console.log(`[test-pwa-update] ALL ${passed} CHECKS PASSED.`);
