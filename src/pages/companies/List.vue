<template>
  <div class="companies-page">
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
            <span class="table-title">Empresas</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="companies" />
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

interface CompanyRecord extends BaseRecord {
  erp_id?: string;
  company_name?: string;
  rut_company?: string;
  codigo_oficina?: string;
  codigo_vendedor?: string;
  status?: string;
  magento_id?: string | number;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CompanyRecord>('companies');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CompanyRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'erp_id',
    title: 'ERP ID',
    width: 120,
    filterType: 'text',
  },
  {
    dataIndex: 'company_name',
    title: 'Nombre Empresa',
    filterType: 'text',
  },
  {
    dataIndex: 'rut_company',
    title: 'RUT Empresa',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_oficina',
    title: 'Código Oficina',
    width: 120,
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_vendedor',
    title: 'Código Vendedor',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'status',
    title: 'Estado',
    width: 100,
  },
  {
    dataIndex: 'magento_id',
    title: 'Magento ID',
    width: 120,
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
.companies-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
