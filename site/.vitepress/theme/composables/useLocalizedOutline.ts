// Page headings carry both languages in .hh-en / .hh-vi spans, while VitePress's
// outline ("Trong trang này" in both desktop aside and mobile/tablet dropdown)
// renders VitePress's concatenated "EN VI" header titles. Rewrite every outline
// link (text + title tooltip), outline/local-nav chrome labels, and document.title
// from the live heading spans so everything follows the active reading mode:
// VI only, EN only, or both.
import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { onContentUpdated, useRoute } from 'vitepress';
import { useBilingualMode } from './useBilingualMode';

export const SITE_TITLE_VI = 'AI Agent và Ứng dụng với LangChain, LangGraph và MCP';
export const SITE_TITLE_EN = 'AI Agents and Applications with LangChain, LangGraph, and MCP';

export function pickHeadingLabel(
  mode: string,
  en: string,
  vi: string,
  fallback = ''
): string {
  const cleanEn = en.trim();
  const cleanVi = vi.trim();
  if (mode === 'en') {
    return cleanEn || cleanVi || fallback;
  }
  if (mode === 'both') {
    if (cleanEn && cleanVi) {
      return cleanEn === cleanVi ? cleanEn : `${cleanEn} / ${cleanVi}`;
    }
    return cleanEn || cleanVi || fallback;
  }
  return cleanVi || cleanEn || fallback;
}

export function initLocalizedOutline() {
  const route = useRoute();
  const { mode } = useBilingualMode();
  let attrObserver: MutationObserver | null = null;
  let domObserver: MutationObserver | null = null;
  let scheduled = false;

  function applyOutlineLinks(currentMode: string) {
    const links = document.querySelectorAll<HTMLAnchorElement>(
      '.VPDocAsideOutline .outline-link, .VPLocalNavOutlineDropdown .outline-link'
    );
    links.forEach((a) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      if (!a.dataset.origTitle) {
        a.dataset.origTitle = a.textContent || '';
      }
      let label = a.dataset.origTitle;
      try {
        const heading = document.getElementById(decodeURIComponent(href.slice(1)));
        const en = heading?.querySelector('.hh-en')?.textContent || '';
        const vi = heading?.querySelector('.hh-vi')?.textContent || '';
        if (en || vi) {
          label = pickHeadingLabel(currentMode, en, vi, a.dataset.origTitle);
        }
      } catch {
        /* keep the original label */
      }
      if (a.textContent !== label) {
        a.textContent = label;
      }
      if (a.getAttribute('title') !== label) {
        a.setAttribute('title', label);
      }
    });
  }

  function applyChromeLabels(currentMode: string) {
    const isEn = currentMode === 'en';
    const outlineLabel = isEn ? 'On this page' : 'Trong trang này';
    const menuLabel = isEn ? 'Chapter contents' : 'Mục lục chương';
    const topLabel = isEn ? 'Return to top' : 'Lên đầu trang';

    const asideTitle = document.querySelector<HTMLElement>('.VPDocAsideOutline .outline-title');
    if (asideTitle && asideTitle.textContent !== outlineLabel) {
      asideTitle.textContent = outlineLabel;
    }

    const dropdownBtnText = document.querySelector<HTMLElement>(
      '.VPLocalNavOutlineDropdown > button .menu-text'
    );
    if (dropdownBtnText && dropdownBtnText.textContent !== outlineLabel) {
      dropdownBtnText.textContent = outlineLabel;
    }

    const dropdownBtn = document.querySelector<HTMLElement>('.VPLocalNavOutlineDropdown > button');
    if (dropdownBtn && !dropdownBtn.querySelector('.menu-text')) {
      if (dropdownBtn.textContent?.trim() !== topLabel) {
        dropdownBtn.textContent = topLabel;
      }
    }

    const topLink = document.querySelector<HTMLElement>('.VPLocalNavOutlineDropdown .top-link');
    if (topLink && topLink.textContent?.trim() !== topLabel) {
      topLink.textContent = topLabel;
    }

    const localMenuText = document.querySelector<HTMLElement>('.VPLocalNav .menu .menu-text');
    if (localMenuText && localMenuText.textContent?.trim() !== menuLabel) {
      localMenuText.textContent = menuLabel;
    }
  }

  function applyDocumentTitle(currentMode: string) {
    const siteTitle = currentMode === 'en' ? SITE_TITLE_EN : SITE_TITLE_VI;
    const h1 = document.querySelector<HTMLElement>('.vp-doc h1');
    const en = h1?.querySelector('.hh-en')?.textContent?.trim() || '';
    const vi = h1?.querySelector('.hh-vi')?.textContent?.trim() || '';
    if (!en && !vi) return;

    const pageLabel = pickHeadingLabel(currentMode, en, vi);
    const nextTitle =
      pageLabel === siteTitle ? siteTitle : `${pageLabel} | ${siteTitle}`;
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }
  }

  function apply() {
    if (typeof document === 'undefined') return;
    const currentMode = document.documentElement.dataset.bilingualMode || mode.value || 'vi';
    applyOutlineLinks(currentMode);
    applyChromeLabels(currentMode);
    applyDocumentTitle(currentMode);
  }

  function scheduleApply() {
    if (scheduled || typeof window === 'undefined') return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      apply();
    });
  }

  onContentUpdated(() => {
    nextTick().then(scheduleApply);
  });

  onMounted(async () => {
    await nextTick();
    apply();
    setTimeout(apply, 60);

    if (typeof MutationObserver !== 'undefined') {
      attrObserver = new MutationObserver(scheduleApply);
      attrObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bilingual-mode'],
      });

      // Watch dynamic mounts inside the layout (e.g. mobile/tablet
      // VPLocalNavOutlineDropdown opening its v-if="open" items list, or
      // VPDocAsideOutline repopulating after content updates).
      const layoutEl = document.querySelector('.Layout') || document.body;
      domObserver = new MutationObserver((mutations) => {
        for (const m of mutations) {
          const target = m.target as Element | null;
          if (
            target?.closest?.('.VPDocAsideOutline, .VPLocalNavOutlineDropdown, .VPLocalNav')
          ) {
            scheduleApply();
            return;
          }
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1) continue;
            const el = node as Element;
            if (
              el.matches?.('.outline-link, .VPDocOutlineItem, .items, .VPLocalNavOutlineDropdown, .VPDocAsideOutline') ||
              el.querySelector?.('.outline-link')
            ) {
              scheduleApply();
              return;
            }
          }
        }
      });
      domObserver.observe(layoutEl, { childList: true, subtree: true });
    }
  });

  onBeforeUnmount(() => {
    attrObserver?.disconnect();
    attrObserver = null;
    domObserver?.disconnect();
    domObserver = null;
  });

  watch(
    [() => route.path, mode],
    async () => {
      await nextTick();
      scheduleApply();
    }
  );
}
