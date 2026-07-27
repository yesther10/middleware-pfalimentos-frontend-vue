/**
 * Definición de rutas del panel de administración.
 * Todas las rutas protegidas tienen meta.authRequired = true.
 * Los componentes se cargan lazy para分割 de código.
 */
import type { RouteRecordRaw } from 'vue-router';

export type MenuGroupId =
  | 'catalog'
  | 'prices'
  | 'dispatch'
  | 'commercial'
  | 'reports'
  | 'system';

export interface RouteMeta {
  label: string;
  icon: string;
  authRequired?: boolean;
  group?: MenuGroupId;
  groupLabel?: string;
}

declare module 'vue-router' {
  interface RouteMetaOverrides {
    label?: string;
    icon?: string;
    authRequired?: boolean;
    group?: MenuGroupId;
    groupLabel?: string;
  }
}

export const routes: RouteRecordRaw[] = [
  // ── Login (public) ──
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/login/Index.vue'),
    meta: {
      label: 'Iniciar sesión',
      icon: '',
      authRequired: false,
    } as RouteMeta,
  },

  // ── Authenticated routes ──
  {
    path: '/',
    component: () => import('@/components/AppLayout.vue'),
    meta: { authRequired: true } as RouteMeta,
    children: [
      // Dashboard
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/pages/dashboard/Index.vue'),
        meta: {
          label: 'Dashboard',
          icon: 'DashboardOutlined',
          group: 'system',
          groupLabel: 'Sistema',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Catálogo ──
      {
        path: 'categories',
        name: 'categories',
        component: () => import('@/pages/categories/List.vue'),
        meta: {
          label: 'Categorías',
          icon: 'AppstoreOutlined',
          group: 'catalog',
          groupLabel: 'Catálogo',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'categories/create',
        name: 'categories-create',
        component: () => import('@/pages/categories/Create.vue'),
        meta: {
          label: 'Nueva categoría',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'categories/:id/edit',
        name: 'categories-edit',
        component: () => import('@/pages/categories/Edit.vue'),
        meta: {
          label: 'Editar categoría',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'attribute-options-attributes',
        name: 'attribute-options-attributes',
        component: () => import('@/pages/attribute-options-attributes/List.vue'),
        meta: {
          label: 'Opciones de Atributos',
          icon: '',
          group: 'catalog',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'attribute-options-options',
        name: 'attribute-options-options',
        component: () => import('@/pages/attribute-options-options/List.vue'),
        meta: {
          label: 'Valores de Opciones',
          icon: '',
          group: 'catalog',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'attribute-options-options/create',
        name: 'attribute-options-options-create',
        component: () => import('@/pages/attribute-options-options/Create.vue'),
        meta: {
          label: 'Nuevo valor',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'attribute-options-options/:id/edit',
        name: 'attribute-options-options-edit',
        component: () => import('@/pages/attribute-options-options/Edit.vue'),
        meta: {
          label: 'Editar valor',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'products',
        name: 'products',
        component: () => import('@/pages/products/List.vue'),
        meta: {
          label: 'Productos',
          icon: 'ShoppingOutlined',
          group: 'catalog',
          groupLabel: 'Catálogo',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'products/create',
        name: 'products-create',
        component: () => import('@/pages/products/Create.vue'),
        meta: {
          label: 'Nuevo producto',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'products/:id/edit',
        name: 'products-edit',
        component: () => import('@/pages/products/Edit.vue'),
        meta: {
          label: 'Editar producto',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Precios ──
      {
        path: 'prices',
        name: 'prices',
        component: () => import('@/pages/prices/Index.vue'),
        meta: {
          label: 'Precios',
          icon: 'DollarOutlined',
          group: 'prices',
          groupLabel: 'Precios',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Despacho ──
      {
        path: 'orders',
        name: 'orders',
        component: () => import('@/pages/orders/Index.vue'),
        meta: {
          label: 'Órdenes',
          icon: 'CarOutlined',
          group: 'dispatch',
          groupLabel: 'Despacho',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Comercial ──
      {
        path: 'stock-sources',
        name: 'stock-sources',
        component: () => import('@/pages/stock-sources/List.vue'),
        meta: {
          label: 'Fuentes de Stock',
          icon: '',
          group: 'commercial',
          groupLabel: 'Comercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'stock-source-stocks',
        name: 'stock-source-stocks',
        component: () => import('@/pages/stock-source-stocks/List.vue'),
        meta: {
          label: 'Stock por Fuente',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'stock-sale-representant-sources',
        name: 'stock-sale-representant-sources',
        component: () => import('@/pages/stock-sale-representant-sources/List.vue'),
        meta: {
          label: 'Fuentes por Rep. Venta',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'frequencies',
        name: 'frequencies',
        component: () => import('@/pages/frequencies/List.vue'),
        meta: {
          label: 'Frecuencias',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'companies',
        name: 'companies',
        component: () => import('@/pages/companies/List.vue'),
        meta: {
          label: 'Empresas',
          icon: 'BuildingOutlined',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'companies-customers',
        name: 'companies-customers',
        component: () => import('@/pages/companies-customers/List.vue'),
        meta: {
          label: 'Clientes',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'companies-sales-representatives',
        name: 'companies-sales-representatives',
        component: () => import('@/pages/companies-sales-representatives/List.vue'),
        meta: {
          label: 'Rep. de Venta',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'credit',
        name: 'credit',
        component: () => import('@/pages/credit/List.vue'),
        meta: {
          label: 'Crédito',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'credit-notes',
        name: 'credit-notes',
        component: () => import('@/pages/credit-notes/List.vue'),
        meta: {
          label: 'Notas de Crédito',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'customer-groups',
        name: 'customer-groups',
        component: () => import('@/pages/customer-groups/List.vue'),
        meta: {
          label: 'Grupos de Clientes',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'companies-prospects',
        name: 'companies-prospects',
        component: () => import('@/pages/companies-prospects/List.vue'),
        meta: {
          label: 'Prospectos',
          icon: '',
          group: 'commercial',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Reportes ──
      {
        path: 'reports/companies-sync',
        name: 'companies-sync-report',
        component: () => import('@/pages/reports/CompaniesSyncReport.vue'),
        meta: {
          label: 'Sync de Empresas',
          icon: '',
          group: 'reports',
          groupLabel: 'Reportes',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'reports/prices-sync',
        name: 'prices-sync-report',
        component: () => import('@/pages/reports/PricesSyncReport.vue'),
        meta: {
          label: 'Sync de Precios',
          icon: '',
          group: 'reports',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Sistema ──
      {
        path: 'logs',
        name: 'logs',
        component: () => import('@/pages/logs/List.vue'),
        meta: {
          label: 'Logs',
          icon: 'FileTextOutlined',
          group: 'system',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'schedules',
        name: 'schedules',
        component: () => import('@/pages/schedules/List.vue'),
        meta: {
          label: 'Programaciones',
          icon: 'ScheduleOutlined',
          group: 'system',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'schedules/create',
        name: 'schedules-create',
        component: () => import('@/pages/schedules/Create.vue'),
        meta: {
          label: 'Nueva programación',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'schedules/:id/edit',
        name: 'schedules-edit',
        component: () => import('@/pages/schedules/Edit.vue'),
        meta: {
          label: 'Editar programación',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('@/pages/users/List.vue'),
        meta: {
          label: 'Usuarios',
          icon: 'UserOutlined',
          group: 'system',
          authRequired: true,
        } as RouteMeta,
      },
      {
        path: 'users/create',
        name: 'users-create',
        component: () => import('@/pages/users/Create.vue'),
        meta: {
          label: 'Nuevo usuario',
          icon: '',
          authRequired: true,
        } as RouteMeta,
      },

      // ── Reportes (legacy redirects) ──
      {
        path: 'reports-customers-companies-credentials',
        name: 'reports-customers-companies-credentials',
        component: () => import('@/pages/reports-customers-companies-credentials/List.vue'),
        meta: {
          label: 'Credenciales Clientes',
          icon: '',
          group: 'reports',
          authRequired: true,
        } as RouteMeta,
      },
    ],
  },

  // ── Catch-all ──
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
    meta: {
      label: 'No encontrada',
      icon: '',
      authRequired: false,
    } as RouteMeta,
  },
];
