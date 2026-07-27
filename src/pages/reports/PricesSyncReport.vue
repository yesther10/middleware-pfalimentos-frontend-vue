<template>
  <div class="prices-sync-report-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <a-card title="Sync de Precios">
          <a-table
            :columns="columns"
            :data-source="data"
            :row-key="(record: SyncRunRecord) => record.id"
            :loading="loading"
            :pagination="paginationProps"
            :expandable="{
              expandedRowRender,
              expandedRowKeys,
              onExpand: handleExpand,
            }"
            @change="handleTableChange"
          >
            <template #emptyText>
              <a-empty :description="loading ? 'Cargando...' : 'Sin datos'" />
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, ref, computed } from 'vue';
import { useTable } from '@/composables/useTable';
import { apiClient } from '@/providers/apiClient';
import type { BaseRecord, ResourceColumn } from '@/types';

interface SyncRunRecord extends BaseRecord {
  started_at?: string;
  ended_at?: string;
  status?: string;
}

interface OfficeDetail {
  oficina: string;
  status: string;
  [key: string]: unknown;
}

const { data, total, loading, pagination: { current, pageSize }, onChange } = useTable<SyncRunRecord>('prices-sync-report');

const paginationProps = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
  total: total.value,
  showSizeChanger: true,
  showTotal: (total: number, range: [number, number]) =>
    `${range[0]}-${range[1]} de ${total} registros`,
  pageSizeOptions: ['10', '20', '50', '100'],
}));

function handleTableChange(pag: { current: number; pageSize: number }) {
  onChange(pag);
}

// ── Expandable rows ──

const expandedRowKeys = ref<(string | number)[]>([]);
const officeData = ref<Record<string | number, OfficeDetail[]>>({});
const officeLoading = ref<Record<string | number, boolean>>({});

async function handleExpand(expanded: boolean, record: SyncRunRecord) {
  if (expanded) {
    expandedRowKeys.value = [record.id];
    if (!officeData.value[record.id]) {
      officeLoading.value[record.id] = true;
      try {
        const response = await apiClient.get<OfficeDetail[]>(`/prices/sync-runs/${record.id}/offices`);
        officeData.value[record.id] = response.data ?? [];
      } catch {
        officeData.value[record.id] = [];
      } finally {
        officeLoading.value[record.id] = false;
      }
    }
  } else {
    expandedRowKeys.value = [];
  }
}

const statusColors: Record<string, string> = {
  success: 'green',
  failed: 'red',
  running: 'processing',
  pending: 'default',
};

const officeColumns = [
  { title: 'Oficina', dataIndex: 'oficina', key: 'oficina', width: 120 },
  { title: 'Estado', dataIndex: 'status', key: 'status', width: 100 },
];

function expandedRowRender(record: SyncRunRecord) {
  if (officeLoading.value[record.id]) {
    return h('div', { style: 'text-align: center; padding: 16px;' }, [
      h('a-spin'),
      h('span', { style: 'margin-left: 8px;' }, 'Cargando oficinas...'),
    ]);
  }

  const offices = officeData.value[record.id];
  if (!offices || offices.length === 0) {
    return h('div', { style: 'padding: 16px; color: rgba(0,0,0,0.45);' }, 'Sin datos de oficinas');
  }

  return h('div', { style: 'padding: 8px;' }, [
    h('h4', { style: 'margin-bottom: 8px;' }, 'Detalle por oficina'),
    h('a-table', {
      columns: officeColumns,
      dataSource: offices,
      pagination: false,
      size: 'small',
      rowKey: 'oficina',
      style: { marginBottom: 0 },
    }),
  ]);
}

// ── Columns ──

const columns: ResourceColumn<SyncRunRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'started_at',
    title: 'Iniciado',
    width: 180,
  },
  {
    dataIndex: 'ended_at',
    title: 'Finalizado',
    width: 180,
  },
  {
    dataIndex: 'status',
    title: 'Estado',
    width: 120,
    render: (value: string) => h('a-tag', { color: statusColors[value] ?? 'default' }, value ?? '—'),
  },
];
</script>

<style scoped>
.prices-sync-report-page {
  width: 100%;
}
</style>
