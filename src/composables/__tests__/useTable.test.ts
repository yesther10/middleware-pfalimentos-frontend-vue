import { describe, it, expect, beforeEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { setActivePinia, createPinia } from 'pinia';
import { ref, nextTick } from 'vue';
import { useTable } from '../useTable';

// Mock the dataProvider
vi.mock('@/providers/dataProvider', () => ({
  getList: vi.fn(),
}));

// Helper to get the mocked getList
async function mockGetList() {
  const { getList } = await import('@/providers/dataProvider');
  return getList as ReturnType<typeof vi.fn>;
}

describe('useTable', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  it('should fetch data on mount (immediate: true)', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 1,
    });

    const wrapper = mount({
      template: '<div />',
      setup() {
        return useTable('categories');
      },
    });

    // Wait for reactivity and async fetch
    await new Promise((r) => setTimeout(r, 0));

    expect(getList).toHaveBeenCalledWith('categories', expect.objectContaining({
      pagination: { current: 1, pageSize: 20 },
      filters: [],
      extraParams: {},
    }));
    expect(wrapper.vm.data).toEqual([{ id: 1, name: 'Test' }]);
    expect(wrapper.vm.total).toBe(1);
    expect(wrapper.vm.loading).toBe(false);
  });

  it('pagination onChange triggers refetch with new page', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 25,
    });

    const wrapper = mount({
      template: '<div />',
      setup() {
        return useTable('categories');
      },
    });

    // Wait for initial fetch
    await new Promise((r) => setTimeout(r, 0));
    getList.mockClear();

    // Change page
    wrapper.vm.onChange({ current: 2, pageSize: 20 });
    await new Promise((r) => setTimeout(r, 0));

    expect(getList).toHaveBeenCalledWith('categories', expect.objectContaining({
      pagination: { current: 2, pageSize: 20 },
    }));
    // pagination.current is a Ref — access with .value when reading through wrapper.vm
    expect(wrapper.vm.pagination.current.value).toBe(2);
    expect(wrapper.vm.pagination.pageSize.value).toBe(20);
  });

  it('setFilters updates filters and triggers refetch', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 1,
    });

    const wrapper = mount({
      template: '<div />',
      setup() {
        return useTable('categories');
      },
    });

    // Wait for initial fetch
    await new Promise((r) => setTimeout(r, 0));
    getList.mockClear();

    // Set filters
    wrapper.vm.setFilters([
      { field: 'name', operator: 'contains', value: 'test' },
    ]);
    await new Promise((r) => setTimeout(r, 0));

    expect(getList).toHaveBeenCalledWith('categories', expect.objectContaining({
      filters: [{ field: 'name', operator: 'contains', value: 'test' }],
    }));
    // Should reset to page 1
    expect(wrapper.vm.pagination.current.value).toBe(1);
  });

  it('enabled=false skips fetch initially', async () => {
    const getList = await mockGetList();

    mount({
      template: '<div />',
      setup() {
        return useTable('categories', { enabled: false });
      },
    });

    await new Promise((r) => setTimeout(r, 0));
    expect(getList).not.toHaveBeenCalled();
  });

  it('enabled changes from false to true triggers fetch', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 1,
    });

    const enabled = ref(false);
    mount({
      template: '<div />',
      setup() {
        return useTable('categories', { enabled });
      },
    });

    // Should NOT fetch initially
    await new Promise((r) => setTimeout(r, 0));
    expect(getList).not.toHaveBeenCalled();

    // Enable
    enabled.value = true;
    await new Promise((r) => setTimeout(r, 0));
    expect(getList).toHaveBeenCalledTimes(1);
  });

  it('extraParams are passed to getList', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 1,
    });

    mount({
      template: '<div />',
      setup() {
        return useTable('categories', { extraParams: { oficina: '123' } });
      },
    });

    await new Promise((r) => setTimeout(r, 0));
    expect(getList).toHaveBeenCalledWith('categories', expect.objectContaining({
      extraParams: { oficina: '123' },
    }));
  });

  it('loading state is true during fetch, false after', async () => {
    const getList = await mockGetList();
    let resolvePromise!: (value: unknown) => void;
    getList.mockReturnValue(
      new Promise((resolve) => {
        resolvePromise = resolve;
      }),
    );

    const wrapper = mount({
      template: '<div />',
      setup() {
        return useTable('categories');
      },
    });

    // Immediately after mount, loading should be true (fetch in progress)
    expect(wrapper.vm.loading).toBe(true);
    expect(wrapper.vm.error).toBeNull();

    // Resolve the fetch
    resolvePromise({ data: [{ id: 1 }], total: 1 });
    await new Promise((r) => setTimeout(r, 0));
    expect(wrapper.vm.loading).toBe(false);
  });

  it('setFilters with merge mode keeps permanent filters', async () => {
    const getList = await mockGetList();
    getList.mockResolvedValue({
      data: [{ id: 1, name: 'Test' }],
      total: 1,
    });

    const wrapper = mount({
      template: '<div />',
      setup() {
        return useTable('categories', {
          permanent: [{ field: 'status', operator: 'eq', value: 'active' }],
        });
      },
    });

    await new Promise((r) => setTimeout(r, 0));
    getList.mockClear();

    // Merge new filter with permanent
    wrapper.vm.setFilters(
      [{ field: 'name', operator: 'contains', value: 'test' }],
      'merge',
    );
    await new Promise((r) => setTimeout(r, 0));

    expect(getList).toHaveBeenCalledWith('categories', expect.objectContaining({
      filters: expect.arrayContaining([
        { field: 'status', operator: 'eq', value: 'active' },
        { field: 'name', operator: 'contains', value: 'test' },
      ]),
    }));
  });
});
