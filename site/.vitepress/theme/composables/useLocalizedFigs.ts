// Figures always show the Vietnamese version once it is localized,
// with no EN | VI switch UI. Swap the <img> inside each article <figure>
// to its figs-vi/ source when figs.json reports viStatus === 'localized'.
import { onMounted, watch, nextTick } from 'vue';
import { useRoute, withBase } from 'vitepress';
import figsData from '../../data/figs.json';

interface FigMeta {
  id: string;
  srcEn: string;
  srcVi: string;
  viStatus: string;
}

export function initLocalizedFigs() {
  const byId = (figsData as { byId: Record<string, FigMeta> }).byId || {};
  const route = useRoute();

  function apply() {
    if (typeof document === 'undefined') return;
    const figures = document.querySelectorAll<HTMLElement>('.vp-doc figure');
    figures.forEach((figEl) => {
      const meta = figEl.id ? byId[figEl.id] : undefined;
      const img = figEl.querySelector('img');
      if (!img || !meta) return;
      img.setAttribute(
        'src',
        withBase(meta.viStatus === 'localized' ? meta.srcVi : meta.srcEn)
      );
    });
  }

  onMounted(async () => {
    await nextTick();
    apply();
  });

  watch(
    () => route.path,
    async () => {
      await nextTick();
      setTimeout(apply, 40);
    }
  );
}
