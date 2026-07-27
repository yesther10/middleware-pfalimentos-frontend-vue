<template>
  <div class="dashboard-page">
    <!-- Loading state -->
    <div v-if="loading" class="dashboard-loading">
      <a-spin size="large" />
      <span style="margin-left: 12px">Cargando dashboard...</span>
    </div>

    <!-- Error state -->
    <a-alert
      v-else-if="error"
      :message="error"
      type="error"
      show-icon
      closable
      class="dashboard-error"
    />

    <!-- Dashboard content -->
    <template v-else-if="metrics">
      <!-- Metric cards -->
      <a-row :gutter="[16, 16]" class="metrics-row">
        <a-col :span="6">
          <a-card class="metric-card">
            <a-statistic
              title="Sincronizaciones exitosas (24h)"
              :value="metrics.successCount24h"
              value-style="color: #52c41a"
            />
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="metric-card">
            <a-statistic
              title="Errores (24h)"
              :value="metrics.errorCount24h"
              value-style="color: #ff4d4f"
            />
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="metric-card">
            <a-statistic
              title="Sincronizaciones en ejecución"
              :value="metrics.runningCount"
              value-style="color: #1890ff"
            />
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="metric-card">
            <a-statistic
              title="Total ejecuciones (24h)"
              :value="metrics.totalRuns24h"
            />
          </a-card>
        </a-col>
      </a-row>

      <!-- Pending by domain table -->
      <a-row :gutter="[16, 16]" class="section-row">
        <a-col :span="12">
          <a-card title="Pendientes por dominio">
            <a-table
              :data-source="metrics.pendingByDomain"
              :columns="pendingColumns"
              :pagination="false"
              row-key="domain"
              :locale="{ emptyText: 'Sin pendientes' }"
              size="small"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'domain'">
                  <router-link
                    v-if="domainRoute(record.domain)"
                    :to="domainRoute(record.domain)"
                  >
                    {{ record.label }}
                  </router-link>
                  <span v-else>{{ record.label }}</span>
                </template>
              </template>
            </a-table>
          </a-card>
        </a-col>

        <!-- Recent errors table -->
        <a-col :span="12">
          <a-card title="Errores recientes">
            <a-table
              :data-source="metrics.recentErrors"
              :columns="errorColumns"
              :pagination="{ pageSize: 10, size: 'small' }"
              row-key="id"
              :locale="{ emptyText: 'Sin errores recientes' }"
              size="small"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'message'">
                  <span class="error-message">{{ record.message }}</span>
                </template>
                <template v-else-if="column.key === 'timestamp'">
                  {{ formatDate(record.timestamp) }}
                </template>
              </template>
            </a-table>
          </a-card>
        </a-col>
      </a-row>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { apiClient, normalizeError } from '@/providers/apiClient';
import type { DashboardMetrics } from '@/types/api';

const loading = ref(true);
const error = ref<string | null>(null);
const metrics = ref<DashboardMetrics | null>(null);

// ── Pending by domain columns ──

const pendingColumns = [
  {
    key: 'domain',
    title: 'Dominio',
    dataIndex: 'domain',
  },
  {
    key: 'label',
    title: 'Etiqueta',
    dataIndex: 'label',
  },
  {
    key: 'pending',
    title: 'Pendientes',
    dataIndex: 'pending',
  },
];

// ── Recent errors columns ──

const errorColumns = [
  {
    key: 'message',
    title: 'Mensaje',
    dataIndex: 'message',
  },
  {
    key: 'timestamp',
    title: 'Fecha',
    dataIndex: 'timestamp',
    width: 180,
  },
];

// ── Domain → Route mapping ──

const DOMAIN_ROUTE_MAP: Record<string, string> = {
  categories: '/categories',
  attribute_options: '/attribute-options-options',
  attribute_attributes: '/attribute-options-attributes',
  products: '/products',
  prices: '/prices',
  stock_sources: '/stock-sources',
  stock_source_stocks: '/stock-source-stocks',
  stock_sale_representant_sources: '/stock-sale-representant-sources',
  frequencies: '/frequencies',
  companies: '/companies',
  companies_customers: '/companies-customers',
  companies_sales_representatives: '/companies-sales-representatives',
  companies_prospects: '/companies-prospects',
  credit: '/credit',
  credit_notes: '/credit-notes',
  customer_groups: '/customer-groups',
  orders: '/orders',
  schedules: '/schedules',
  users: '/users',
  logs: '/logs',
};

function domainRoute(domain: string): string | undefined {
  return DOMAIN_ROUTE_MAP[domain] ?? undefined;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  try {
    const date = new Date(dateStr);
    return date.toLocaleString('es-CL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

// ── Fetch metrics ──

onMounted(async () => {
  try {
    const { data } = await apiClient.get<DashboardMetrics>('/dashboard/metrics');
    metrics.value = data;
  } catch (err: unknown) {
    const normalized = normalizeError(err);
    error.value = normalized.message || 'Error al cargar métricas del dashboard';
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.dashboard-page {
  width: 100%;
}

.dashboard-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
}

.dashboard-error {
  margin-bottom: 16px;
}

.metrics-row {
  margin-bottom: 16px;
}

.metric-card {
  text-align: center;
}

.section-row {
  margin-top: 16px;
}

.error-message {
  color: #ff4d4f;
  font-size: 13px;
}
</style>
