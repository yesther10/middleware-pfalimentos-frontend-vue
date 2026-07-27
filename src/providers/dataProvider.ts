/**
 * Data provider genérico contra la API REST de NestJS — traduce
 * getList/getOne/create/update/deleteOne a los endpoints reales
 * (ver resourcePaths.ts).
 */
import { apiClient } from './apiClient';
import { getPath } from './resourcePaths';
import type { PaginatedResult, BaseRecord, CrudFilter, PaginationState } from '@/types';

export interface GetListParams {
  pagination?: Partial<PaginationState>;
  filters?: CrudFilter[];
  extraParams?: Record<string, string>;
}

export interface GetListResult<T = BaseRecord> {
  data: T[];
  total: number;
}

/**
 * Traduce filtros a query params:
 * - `oficina` (caso especial de prices/) viaja como query param plano `?oficina=`
 * - Cualquier otro filtro viaja como `?filters=<json>`
 */
function filtersToParams(filters?: CrudFilter[]): Record<string, unknown> {
  if (!filters || filters.length === 0) return {};

  const params: Record<string, unknown> = {};
  const conditions: CrudFilter[] = [];

  for (const filter of filters) {
    if (filter.field === 'oficina' && filter.operator === 'eq') {
      params.oficina = filter.value;
      continue;
    }
    conditions.push(filter);
  }

  if (conditions.length > 0) {
    params.filters = JSON.stringify(conditions);
  }

  return params;
}

export async function getList<T = BaseRecord>(
  resource: string,
  params?: GetListParams,
): Promise<GetListResult<T>> {
  const path = getPath(resource);
  const page = params?.pagination?.current ?? 1;
  const limit = params?.pagination?.pageSize ?? 20;

  const queryParams = {
    page,
    limit,
    ...filtersToParams(params?.filters),
    ...(params?.extraParams ?? {}),
  };

  const { data } = await apiClient.get<PaginatedResult<T>>(`/${path}`, {
    params: queryParams,
  });

  return { data: data.data, total: data.total };
}

export async function getOne<T = BaseRecord>(
  resource: string,
  id: string | number,
): Promise<T> {
  const path = getPath(resource);
  const { data } = await apiClient.get<T>(`/${path}/${id}`);
  return data;
}

export async function createRecord<T = BaseRecord>(
  resource: string,
  payload: Record<string, unknown>,
): Promise<T> {
  const path = getPath(resource);
  const { data } = await apiClient.post<T>(`/${path}`, payload);
  return data;
}

export async function updateRecord<T = BaseRecord>(
  resource: string,
  id: string | number,
  payload: Record<string, unknown>,
): Promise<T> {
  const path = getPath(resource);
  const { data } = await apiClient.put<T>(`/${path}/${id}`, payload);
  return data;
}

export async function deleteRecord(
  resource: string,
  id: string | number,
): Promise<void> {
  const path = getPath(resource);
  await apiClient.delete(`/${path}/${id}`);
}
