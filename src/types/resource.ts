/**
 * Tipos para la capa de datos genérica (dataProvider + composables).
 */
import type { VNode } from 'vue';

export interface BaseRecord {
  id: string | number;
  [key: string]: unknown;
}

export type CrudOperator = 'contains' | 'eq';

export interface CrudFilter {
  field: string;
  operator: CrudOperator;
  value: string | number;
}

export interface ResourceColumn<T = any> {
  dataIndex: keyof T | string;
  title: string;
  render?: (value: any, record: T, index: number) => VNode | string;
  width?: number;
  filterType?: 'text' | 'select';
  filterOptions?: { label: string; value: string }[];
}

export interface TableProps<T = any> {
  columns: ResourceColumn<T>[];
  resource: string;
  title?: string;
  creatable?: boolean;
  actions?: boolean;
  extraParams?: Record<string, string>;
}

export interface UseTableOptions {
  permanent?: CrudFilter[];
  enabled?: boolean;
  extraParams?: Record<string, string>;
}

export interface PaginationState {
  current: number;
  pageSize: number;
}
