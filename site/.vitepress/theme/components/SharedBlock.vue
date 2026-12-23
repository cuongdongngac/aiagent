<template>
  <section class="shared-block">
    <header
      v-if="title || titleVi || badge"
      class="shared-block-header"
      :class="{ 'has-bilingual-title': Boolean(title && titleVi) }"
    >
      <span
        v-if="badge"
        class="shared-block-badge"
        :class="{ 'is-bilingual': Boolean(badgeVi) }"
      >
        <span class="shared-block-badge-en">{{ badgeEn }}</span>
        <span v-if="badgeVi" class="shared-block-badge-vi">{{ badgeVi }}</span>
      </span>
      <span v-if="title" class="shared-block-title-en">{{ title }}</span>
      <span v-if="titleVi" class="shared-block-title-vi">{{ titleVi }}</span>
    </header>
    <div class="shared-block-body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    badge?: string;
    title?: string;
    titleVi?: string;
  }>(),
  {
    badge: 'Shared · Dùng chung EN / VI',
  }
);

// Shared titles always render EN on top, VI below (split "EN · VI" badges).
const badgeEn = computed(() => {
  const i = (props.badge || '').indexOf('·');
  return i === -1 ? props.badge : props.badge.slice(0, i).trim();
});
const badgeVi = computed(() => {
  const i = (props.badge || '').indexOf('·');
  return i === -1 ? '' : props.badge.slice(i + 1).trim();
});
</script>

<style scoped>
.shared-block {
  margin: 18px 0;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.shared-block-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  font-size: 13.5px;
  text-align: center;
}

.shared-block-badge {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 3px 12px 4px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  line-height: 1.35;
}

.shared-block-badge-en {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.shared-block-badge-vi {
  font-size: 10.5px;
  font-style: italic;
  font-weight: 500;
  opacity: 0.9;
}

.shared-block-title-en {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.shared-block-title-vi {
  font-size: 12.5px;
  font-style: italic;
  color: var(--vp-c-text-2);
}

.shared-block-body {
  padding: 12px 16px;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow-wrap: break-word;
}

@media (max-width: 640px) {
  .shared-block-header {
    padding: 10px 12px;
  }

  .shared-block-body {
    padding: 10px 12px;
  }
}

.shared-block-body :deep(> :first-child) {
  margin-top: 0;
}

.shared-block-body :deep(> :last-child) {
  margin-bottom: 0;
}

.shared-block-body :deep(div[class*='language-']) {
  margin: 8px 0;
}
</style>
