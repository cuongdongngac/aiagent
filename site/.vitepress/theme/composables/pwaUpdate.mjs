// Shared PWA auto-update helpers (PwaInstall.vue + node tests).
// Kept dependency-free (.mjs) so Vite and plain node can both import it.

// Same breakpoint as the mobile fixed bottom chapter bar (ChapterNav.vue)
// and every `@media (max-width: 959px)` rule in style.css.
export const MOBILE_QUERY = '(max-width: 959px)';

export const RELOAD_GUARD_KEY = 'bilingual-book-sw-reloaded-at';
export const RELOAD_GUARD_MS = 10_000;

/**
 * True when the reader is on a mobile viewport, where service-worker
 * updates are applied automatically. Desktop keeps the manual toast.
 * `matcher` defaults to window.matchMedia; injectable for tests.
 */
export function isMobileViewport(matcher) {
  const mm =
    matcher ||
    (typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia.bind(window)
      : null);
  if (!mm) return false;
  try {
    return mm(MOBILE_QUERY).matches === true;
  } catch {
    return false;
  }
}

/**
 * Reload-loop guard for the controllerchange handler. Returns true when
 * this page instance may reload for the new worker, stamping `now` so a
 * second controllerchange within the window is ignored. Storage failures
 * fail open (the component's in-memory flag still blocks double reloads).
 */
export function consumeReloadGuard(storage, now = Date.now()) {
  try {
    const last = Number(storage.getItem(RELOAD_GUARD_KEY) || '0');
    if (Number.isFinite(last) && now - last < RELOAD_GUARD_MS) return false;
    storage.setItem(RELOAD_GUARD_KEY, String(now));
    return true;
  } catch {
    return true;
  }
}
