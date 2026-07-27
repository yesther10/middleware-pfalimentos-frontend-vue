/**
 * Pinia store para modo oscuro/claro.
 * Persiste la preferencia en localStorage y se inicializa desde:
 * 1. localStorage (key: middleware-pfalimentos-color-mode)
 * 2. prefers-color-scheme del sistema operativo
 * 3. 'light' como fallback
 */
import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import { theme } from 'ant-design-vue';

const STORAGE_KEY = 'middleware-pfalimentos-color-mode';

export const useColorModeStore = defineStore('colorMode', () => {
  const mode = ref<'light' | 'dark'>('light');

  // Initialize
  function init() {
    const stored = localStorage.getItem(STORAGE_KEY) as 'light' | 'dark' | null;
    if (stored === 'light' || stored === 'dark') {
      mode.value = stored;
    } else {
      // Fallback to system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      mode.value = prefersDark ? 'dark' : 'light';
    }
  }

  const algorithm = computed(() =>
    mode.value === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
  );

  function toggle() {
    mode.value = mode.value === 'light' ? 'dark' : 'light';
  }

  // Persist to localStorage on change
  watch(mode, (val) => {
    localStorage.setItem(STORAGE_KEY, val);
    // Also toggle class on <html> for any CSS-based dark mode
    document.documentElement.classList.toggle('dark', val === 'dark');
  });

  return {
    mode,
    algorithm,
    init,
    toggle,
  };
});
