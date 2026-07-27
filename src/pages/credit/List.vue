<template>
  <div class="credit-page">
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
            <span class="table-title">Crédito</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="credit" />
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import ResourceTable from '@/components/ResourceTable.vue';
import SyncPanel from '@/components/SyncPanel.vue';
import MigrationStatusTag from '@/components/MigrationStatusTag.vue';
import { useTable } from '@/composables/useTable';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';
import { MIGRATION_STATUS_FILTER_OPTIONS } from '@/components/MigrationStatusTag.vue';

interface CreditRecord extends BaseRecord {
  rut_cliente?: string;
  credito?: number;
  deuda?: number;
  compra_habilitada?: boolean;
  motivo_restriccion?: string;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CreditRecord>('credit');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

function booleanRender(value: boolean) {
  return h('a-tag', { color: value ? 'green' : 'red' }, value ? 'Sí' : 'No');
}

const columns: ResourceColumn<CreditRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'rut_cliente',
    title: 'RUT Cliente',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'credito',
    title: 'Crédito',
    width: 100,
  },
  {
    dataIndex: 'deuda',
    title: 'Deuda',
    width: 100,
  },
  {
    dataIndex: 'compra_habilitada',
    title: 'Compra Habilitada',
    width: 140,
    render: (value: boolean) => booleanRender(value),
  },
  {
    dataIndex: 'motivo_restriccion',
    title: 'Motivo Restricción',
    filterType: 'text',
  },
  {
    dataIndex: 'estado_migracion',
    title: 'Estado Migración',
    width: 150,
    filterType: 'select',
    filterOptions: MIGRATION_STATUS_FILTER_OPTIONS,
    render: (value: number) => h(MigrationStatusTag, { value }),
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.credit-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
