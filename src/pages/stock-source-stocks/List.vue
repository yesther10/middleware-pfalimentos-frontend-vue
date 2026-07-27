<template>
  <div class="stock-source-stocks-page">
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
            <span class="table-title">Stock por Fuente</span>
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

interface StockSourceStockRecord extends BaseRecord {
  codigo_producto?: string;
  calibre_producto?: string;
  codigo_despacho?: string;
  cantidad?: number;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<StockSourceStockRecord>('stock-source-stocks');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<StockSourceStockRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'codigo_producto',
    title: 'Código Producto',
    filterType: 'text',
  },
  {
    dataIndex: 'calibre_producto',
    title: 'Calibre Producto',
    width: 140,
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_despacho',
    title: 'Código Despacho',
    width: 150,
    filterType: 'text',
  },
  {
    dataIndex: 'cantidad',
    title: 'Cantidad',
    width: 100,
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
.stock-source-stocks-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
