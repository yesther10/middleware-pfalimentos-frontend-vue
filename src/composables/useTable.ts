/**
 * Composable para manejar el estado de tablas paginadas.
 * Llama a dataProvider.getList internamente y expone estado reactivo
 * para paginación, filtros, carga y datos.
 *
 * Soporta opciones reactivas (Ref/ComputedRef) para `enabled` y `extraParams`,
 * permitiendo que la tabla responda a cambios en tiempo real.
 */
import { ref, watch, computed, toValue, type Ref, type MaybeRefOrGetter } from 'vue';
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

  // Unwrap enabled (supports plain boolean, Ref, getter)
  const enabled = computed(() => {
    const e = options?.enabled;
    if (e === undefined || e === null) return true;
    return toValue(e);
  });

  // Unwrap extraParams (supports plain object, Ref, getter)
  const extraParams = computed(() => {
    const ep = options?.extraParams;
    return (ep ? toValue(ep) : {}) as Record<string, string>;
  });

  async function fetchData() {
    if (!enabled.value) {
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

  // Watch pagination, filters, and extraParams changes.
  // immediate: true ensures data is fetched on first render.
  watch(
    [current, pageSize, filters, extraParams, enabled],
    () => {
      if (enabled.value) {
        fetchData();
      }
    },
    { deep: true, immediate: true },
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
