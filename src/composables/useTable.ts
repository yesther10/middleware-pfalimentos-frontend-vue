/**
 * Composable para manejar el estado de tablas paginadas.
 * Llama a dataProvider.getList internamente y expone estado reactivo
 * para paginación, filtros, carga y datos.
 */
import { ref, reactive, watch, computed, type Ref } from 'vue';
import { getList, type GetListResult } from '@/providers/dataProvider';
import type { CrudFilter, BaseRecord, UseTableOptions } from '@/types';

export interface UseTableReturn<T = BaseRecord> {
  data: Ref<T[]>;
  total: Ref<number>;
  loading: Ref<boolean>;
  error: Ref<string | null>;
  pagination: { current: Ref<number>; pageSize: Ref<number> };
  filters: Ref<CrudFilter[]>;
  onChange: (pagination: { current: number; pageSize: number }) => void;
  setFilters: (filters: CrudFilter[], mode?: 'replace' | 'merge') => void;
  refresh: () => Promise<void>;
}

export function useTable<T = BaseRecord>(
  resource: string,
  options?: UseTableOptions,
): UseTableReturn<T> {
  const data = ref<T[]>([]) as Ref<T[]>;
  const total = ref(0);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const current = ref(1);
  const pageSize = ref(20);
  const filters = ref<CrudFilter[]>(options?.permanent ?? []);

  // Whether the query is enabled
  const enabled = options?.enabled ?? true;

  // Extra params (e.g., ?oficina=X for prices)
  const extraParams = computed(() => options?.extraParams ?? {});

  async function fetchData() {
    if (!enabled) {
      loading.value = false;
      return;
    }

    loading.value = true;
    error.value = null;

    try {
      const result: GetListResult<T> = await getList<T>(resource, {
        pagination: { current: current.value, pageSize: pageSize.value },
        filters: filters.value,
        extraParams: extraParams.value,
      });
      data.value = result.data;
      total.value = result.total;
    } catch (err: any) {
      error.value = err?.message ?? 'Error al cargar datos';
      data.value = [];
      total.value = 0;
    } finally {
      loading.value = false;
    }
  }

  function onChange(newPagination: { current: number; pageSize: number }) {
    current.value = newPagination.current;
    pageSize.value = newPagination.pageSize;
  }

  function setFilters(newFilters: CrudFilter[], mode: 'replace' | 'merge' = 'replace') {
    if (mode === 'merge') {
      // Merge with permanent filters
      const permanent = options?.permanent ?? [];
      const merged = [...newFilters];
      for (const p of permanent) {
        if (!merged.find((f) => f.field === p.field && f.operator === p.operator)) {
          merged.push(p);
        }
      }
      filters.value = merged;
    } else {
      // Replace: keep only permanent filters
      filters.value = [...(options?.permanent ?? []), ...newFilters];
    }
    // Reset to first page when filters change
    current.value = 1;
  }

  // Watch pagination, filters, and extraParams changes
  watch(
    [current, pageSize, filters, extraParams, () => enabled],
    () => {
      if (enabled) {
        fetchData();
      }
    },
    { deep: true },
  );

  return {
    data,
    total,
    loading,
    error,
    pagination: { current, pageSize },
    filters,
    onChange,
    setFilters,
    refresh: fetchData,
  };
}
