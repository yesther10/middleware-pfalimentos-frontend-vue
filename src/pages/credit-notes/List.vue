<template>
  <div class="credit-notes-page">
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
            <span class="table-title">Notas de Crédito</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="credit-notes" />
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

interface CreditNoteRecord extends BaseRecord {
  numero_nota_credito?: string;
  codigo_cliente?: string;
  numero_documento?: string;
  monto?: number;
  saldo?: number;
  estado_documento?: string;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CreditNoteRecord>('credit-notes');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CreditNoteRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'numero_nota_credito',
    title: 'N° Nota Crédito',
    width: 140,
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_cliente',
    title: 'Código Cliente',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'numero_documento',
    title: 'N° Documento',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'monto',
    title: 'Monto',
    width: 100,
  },
  {
    dataIndex: 'saldo',
    title: 'Saldo',
    width: 100,
  },
  {
    dataIndex: 'estado_documento',
    title: 'Estado Documento',
    width: 140,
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
.credit-notes-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
