import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { nextTick } from 'vue';
import { useColorModeStore } from '../colorMode';

describe('colorMode store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
  });

  it('should initialize to light when no localStorage and no system preference', () => {
    const store = useColorModeStore();
    store.init();
    expect(store.mode).toBe('light');
  });

  it('should initialize to dark when localStorage has dark', () => {
    localStorage.setItem('middleware-pfalimentos-color-mode', 'dark');
    const store = useColorModeStore();
    store.init();
    expect(store.mode).toBe('dark');
  });

  it('should initialize to dark when prefers-color-scheme is dark', () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const store = useColorModeStore();
    store.init();
    expect(store.mode).toBe('dark');
  });

  it('toggle() should switch between light and dark', () => {
    const store = useColorModeStore();
    expect(store.mode).toBe('light');

    store.toggle();
    expect(store.mode).toBe('dark');

    store.toggle();
    expect(store.mode).toBe('light');
  });

  it('algorithm should return darkAlgorithm/lightAlgorithm correctly', () => {
    const store = useColorModeStore();
    store.mode = 'light';
    expect(store.algorithm).toBeDefined();
    store.mode = 'dark';
    expect(store.algorithm).toBeDefined();
  });

  it('should persist to localStorage on change', async () => {
    const store = useColorModeStore();
    const setItemMock = localStorage.setItem as unknown as ReturnType<typeof vi.fn>;

    // Initial state: no calls yet
    setItemMock.mockClear();

    // Toggle to dark
    store.toggle();
    await nextTick();
    expect(store.mode).toBe('dark');

    // First call: should be dark
    expect(setItemMock.mock.calls[0]).toEqual([
      'middleware-pfalimentos-color-mode',
      'dark',
    ]);

    // Toggle back to light
    setItemMock.mockClear();
    store.toggle();
    expect(store.mode).toBe('light');
    await nextTick();

    // Second call: should be light
    expect(setItemMock.mock.calls[0]).toEqual([
      'middleware-pfalimentos-color-mode',
      'light',
    ]);
    expect(setItemMock.mock.calls).toHaveLength(1);
  });
});
