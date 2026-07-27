<template>
  <div class="stock-sale-representant-sources-page">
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
            <span class="table-title">Fuentes por Rep. Venta</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="stock" />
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

interface StockSaleRepresentantSourceRecord extends BaseRecord {
  codigo_vendedor?: string;
  codigo_despacho?: string;
  source_code?: string;
  descripcion?: string;
  es_central?: boolean;
  activo?: boolean;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<StockSaleRepresentantSourceRecord>('stock-sale-representant-sources');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

function booleanRender(value: boolean) {
  return h('a-tag', { color: value ? 'green' : 'red' }, value ? 'Sí' : 'No');
}

const columns: ResourceColumn<StockSaleRepresentantSourceRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'codigo_vendedor',
    title: 'Código Vendedor',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_despacho',
    title: 'Código Despacho',
    width: 140,
    filterType: 'text',
  },
  {
    dataIndex: 'source_code',
    title: 'Código Fuente',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'descripcion',
    title: 'Descripción',
    filterType: 'text',
  },
  {
    dataIndex: 'es_central',
    title: 'Es Central',
    width: 100,
    render: (value: boolean) => booleanRender(value),
  },
  {
    dataIndex: 'activo',
    title: 'Activo',
    width: 90,
    render: (value: boolean) => booleanRender(value),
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
.stock-sale-representant-sources-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
