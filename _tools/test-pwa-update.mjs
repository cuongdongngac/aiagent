// Focused test for the PWA auto-update helpers used by PwaInstall.vue.
// Convention mirrors check-site.mjs: plain node script, non-zero exit on failure.
// Run: npm --prefix site run test
import assert from 'node:assert/strict';

import {
  MOBILE_QUERY,
  RELOAD_GUARD_KEY,
  RELOAD_GUARD_MS,
  consumeReloadGuard,
  isMobileViewport,
} from '../site/.vitepress/theme/composables/pwaUpdate.mjs';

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
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`[test-pwa-update] ok - ${name}`);
}

// --- isMobileViewport: auto-apply updates only on mobile -------------------
check('pins the mobile breakpoint to the 960px project breakpoint', () => {
  let seenQuery = '';
  const result = isMobileViewport((q) => {
    seenQuery = q;
    return { matches: true };
  });
  assert.equal(result, true);
  assert.equal(seenQuery, '(max-width: 959px)');
  assert.equal(MOBILE_QUERY, '(max-width: 959px)');
});

check('returns false on desktop viewports', () => {
  assert.equal(
    isMobileViewport(() => ({ matches: false })),
    false
  );
});

check('returns false when matchMedia throws', () => {
  assert.equal(
    isMobileViewport(() => {
      throw new Error('no matchMedia');
    }),
    false
  );
});

check('returns false without a matcher outside the browser', () => {
  assert.equal(isMobileViewport(undefined), false);
});

// --- consumeReloadGuard: exactly one auto-reload per update ----------------
check('allows the first reload and stamps the guard', () => {
  const storage = makeStorage();
  assert.equal(consumeReloadGuard(storage, 1_000_000), true);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1000000');
  assert.equal(RELOAD_GUARD_MS, 10_000);
});

check('blocks a second reload inside the guard window', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: '1000000' });
  assert.equal(consumeReloadGuard(storage, 1_000_000 + 9_999), false);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1000000');
});

check('allows a reload once the guard window expires', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: '1000000' });
  assert.equal(consumeReloadGuard(storage, 1_000_000 + 10_000), true);
  assert.equal(storage.getItem(RELOAD_GUARD_KEY), '1010000');
});

check('treats a corrupt guard value as expired', () => {
  const storage = makeStorage({ [RELOAD_GUARD_KEY]: 'not-a-number' });
  assert.equal(consumeReloadGuard(storage, 2_000_000), true);
});

check('proceeds when storage is unavailable', () => {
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

console.log(`[test-pwa-update] ALL ${passed} CHECKS PASSED.`);
