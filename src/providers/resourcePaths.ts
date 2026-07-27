/**
 * Mapeo resource → path REST real en la API. La mayoría coincide 1:1
 * (`categories` → `/categories`), pero varios dominios tienen sub-recursos
 * anidados bajo el path de otro módulo.
 */
export const RESOURCE_PATHS: Record<string, string> = {
  categories: 'categories',
  'attribute-options-attributes': 'attribute-options/attributes',
  'attribute-options-options': 'attribute-options/options',
  products: 'products',
  prices: 'prices',
  'stock-sources': 'stock/sources',
  'stock-source-stocks': 'stock/source-stocks',
  'stock-sale-representant-sources': 'stock/sale-representant-sources',
  frequencies: 'frequencies',
  companies: 'companies',
  'companies-customers': 'companies/customers',
  'companies-sales-representatives': 'companies/sales-representatives',
  credit: 'credit',
  'credit-notes': 'credit-notes',
  'customer-groups': 'customer-groups',
  'companies-prospects': 'companies-prospects',
  orders: 'orders',
  logs: 'logs',
  users: 'users',
  'reports-customers-companies-credentials': 'reports/customers-companies-credentials',
  'prices-sync-report': 'prices/sync-runs',
  'companies-sync-report': 'companies/sync-runs',
  schedules: 'schedules',
};

export function getPath(resource: string): string {
  return RESOURCE_PATHS[resource] ?? resource;
}
