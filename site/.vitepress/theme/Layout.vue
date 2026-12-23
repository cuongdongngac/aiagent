<template>
  <Layout>
    <template #nav-bar-content-after>
      <LanguageToggle />
    </template>

    <template #layout-bottom>
      <ChapterNav />
      <SidebarToggle />
      <PwaInstall />
    </template>
  </Layout>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue';
import DefaultTheme from 'vitepress/theme';
import ChapterNav from './components/ChapterNav.vue';
import LanguageToggle from './components/LanguageToggle.vue';
import PwaInstall from './components/PwaInstall.vue';
import SidebarToggle from './components/SidebarToggle.vue';
import { initBilingualMode } from './composables/useBilingualMode';
import { initLocalizedFigs } from './composables/useLocalizedFigs';
import { initLocalizedOutline } from './composables/useLocalizedOutline';

const { Layout } = DefaultTheme;

initLocalizedFigs();
initLocalizedOutline();

function onMobileSidebarLinkClick(e: MouseEvent) {
  if (typeof window === 'undefined' || window.innerWidth >= 960) return;
  const target = e.target as HTMLElement | null;
  const link = target?.closest('.VPSidebar.open a[href]') as HTMLAnchorElement | null;
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  let targetUrl: URL | null = null;
  try {
    targetUrl = new URL(href, window.location.href);
  } catch {
    targetUrl = null;
  }

  const normPath = (p: string) => p.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const isSamePage =
    !!targetUrl &&
    targetUrl.origin === window.location.origin &&
    normPath(targetUrl.pathname) === normPath(window.location.pathname);

  // Close the mobile sidebar drawer immediately after the link click dispatches.
  window.setTimeout(() => {
    const backdrop = document.querySelector<HTMLElement>('.VPBackdrop.backdrop');
    if (backdrop) {
      backdrop.click();
    }

    if (isSamePage && targetUrl) {
      // Wait for VPSidebar's scroll lock to release before scrolling to the target section.
      const hash = targetUrl.hash;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (hash) {
            const id = decodeURIComponent(hash.slice(1));
            const heading = document.getElementById(id);
            if (heading) {
              heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    }
  }, 0);
}

onMounted(() => {
  initBilingualMode();
  if (typeof document !== 'undefined') {
    document.addEventListener('click', onMobileSidebarLinkClick, true);
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', onMobileSidebarLinkClick, true);
  }
});
</script>
