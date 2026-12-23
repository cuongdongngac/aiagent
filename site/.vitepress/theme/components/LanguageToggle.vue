<template>
  <div class="lang-toggle" role="group" aria-label="Chế độ ngôn ngữ đọc sách">
    <button
      type="button"
      class="lang-toggle-btn"
      :class="{ active: mode === 'vi' }"
      :aria-pressed="mode === 'vi'"
      title="Chế độ 1 cột Tiếng Việt (mặc định)"
      @click="setMode('vi')"
    >
      VI
    </button>
    <button
      type="button"
      class="lang-toggle-btn"
      :class="{ active: mode === 'en' }"
      :aria-pressed="mode === 'en'"
      title="Chế độ 1 cột Tiếng Anh nguyên bản"
      @click="setMode('en')"
    >
      EN
    </button>
    <button
      type="button"
      class="lang-toggle-btn"
      :class="{ active: mode === 'both' }"
      :aria-pressed="mode === 'both'"
      title="Chế độ song ngữ 2 cột đối chiếu"
      @click="setMode('both')"
    >
      <span class="lt-full">2 cột</span>
      <span class="lt-short" aria-hidden="true">2C</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useBilingualMode, initBilingualMode } from '../composables/useBilingualMode';

const { mode, setMode } = useBilingualMode();

onMounted(() => {
  initBilingualMode();
});
</script>

<style scoped>
.lang-toggle {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: 2px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  margin-left: 8px;
}

.lang-toggle-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-toggle-btn:hover:not(.active) {
  color: var(--vp-c-text-1);
}

.lang-toggle-btn.active {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.lt-short {
  display: none;
}

@media (max-width: 520px) {
  .lang-toggle {
    margin-left: 2px;
    padding: 2px;
  }

  .lang-toggle-btn {
    font-size: 11px;
    padding: 5px 7px;
  }

  .lt-full {
    display: none;
  }

  .lt-short {
    display: inline;
  }
}

@media (max-width: 380px) {
  .lang-toggle-btn {
    font-size: 10.5px;
    padding: 4px 6px;
  }
}
</style>
