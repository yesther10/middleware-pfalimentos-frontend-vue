<template>
  <div class="logs-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <ResourceTable
          :columns="columns"
          :data="data"
          :total="total"
          :loading="loading"
          :pagination="paginationValue"
          @change="onChange"
          @set-filters="handleSetFilters"
        >
          <template #toolbar>
            <span class="table-title">Logs</span>
          </template>
        </ResourceTable>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import { Modal } from 'ant-design-vue';
import ResourceTable from '@/components/ResourceTable.vue';
import { useTable } from '@/composables/useTable';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface LogRecord extends BaseRecord {
  name_process?: string;
  status?: string;
  created_at?: string;
  end_at?: string;
  payload?: any;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<LogRecord>('logs');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

function viewPayload(payload: any) {
  Modal.info({
    title: 'Payload',
    content: h('pre', {
      style: 'max-height: 500px; overflow: auto; white-space: pre-wrap; word-break: break-word; background: #f5f5f5; padding: 12px; border-radius: 4px;',
    }, JSON.stringify(payload, null, 2)),
    width: 700,
    okText: 'Cerrar',
  });
}

const statusColors: Record<string, string> = {
  success: 'green',
  failed: 'red',
  running: 'processing',
  pending: 'default',
};

const columns: ResourceColumn<LogRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'name_process',
    title: 'Proceso',
    filterType: 'text',
  },
  {
    dataIndex: 'status',
    title: 'Estado',
    width: 120,
    render: (value: string) => h('a-tag', { color: statusColors[value] ?? 'default' }, value ?? '—'),
    filterType: 'select',
    filterOptions: [
      { label: 'Success', value: 'success' },
      { label: 'Failed', value: 'failed' },
      { label: 'Running', value: 'running' },
      { label: 'Pending', value: 'pending' },
    ],
  },
  {
    dataIndex: 'created_at',
    title: 'Iniciado',
    width: 180,
  },
  {
    dataIndex: 'end_at',
    title: 'Finalizado',
    width: 180,
  },
  {
    dataIndex: 'payload',
    title: 'Payload',
    width: 100,
    render: (value: any) => {
      if (!value) return h('span', '—');
      return h('a-button', {
        type: 'link',
        size: 'small',
        onClick: () => viewPayload(value),
      }, 'Ver JSON');
    },
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.logs-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
