/**
 * Composable para manejar el estado de formularios de recursos.
 * Proporciona carga de registro existente y operaciones CRUD.
 */
import { ref, type Ref } from 'vue';
import {
  getOne,
  createRecord,
  updateRecord,
} from '@/providers/dataProvider';
import type { BaseRecord } from '@/types';

export interface UseFormReturn<T = BaseRecord> {
  record: Ref<T | null>;
  loading: Ref<boolean>;
  saving: Ref<boolean>;
  error: Ref<string | null>;
  getOne: (id: string | number) => Promise<void>;
  create: (data: Record<string, unknown>) => Promise<T>;
  update: (id: string | number, data: Record<string, unknown>) => Promise<T>;
}

export function useForm<T = BaseRecord>(
  resource: string,
): UseFormReturn<T> {
  const record = ref<T | null>(null) as Ref<T | null>;
  const loading = ref(false);
  const saving = ref(false);
  const error = ref<string | null>(null);

  async function fetchOne(id: string | number) {
    loading.value = true;
    error.value = null;
    try {
      record.value = await getOne<T>(resource, id);
    } catch (err: any) {
      error.value = err?.message ?? 'Error al cargar registro';
      record.value = null;
    } finally {
      loading.value = false;
    }
  }

  async function create(data: Record<string, unknown>): Promise<T> {
    saving.value = true;
    error.value = null;
    try {
      const result = await createRecord<T>(resource, data);
      return result;
    } catch (err: any) {
      error.value = err?.message ?? 'Error al crear registro';
      throw err;
    } finally {
      saving.value = false;
    }
  }

  async function update(id: string | number, data: Record<string, unknown>): Promise<T> {
    saving.value = true;
    error.value = null;
    try {
      const result = await updateRecord<T>(resource, id, data);
      return result;
    } catch (err: any) {
      error.value = err?.message ?? 'Error al actualizar registro';
      throw err;
    } finally {
      saving.value = false;
    }
  }

  return {
    record,
    loading,
    saving,
    error,
    getOne: fetchOne,
    create,
    update,
  };
}
