<template>
  <div class="companies-customers-page">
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
            <span class="table-title">Clientes</span>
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

interface CompaniesCustomerRecord extends BaseRecord {
  erp_id?: string;
  firstname?: string;
  lastname?: string;
  email?: string;
  rut?: string;
  magento_id?: string | number;
  estado_migracion?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CompaniesCustomerRecord>('companies-customers');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CompaniesCustomerRecord>[] = [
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
    dataIndex: 'firstname',
    title: 'Nombre',
    filterType: 'text',
  },
  {
    dataIndex: 'lastname',
    title: 'Apellido',
    filterType: 'text',
  },
  {
    dataIndex: 'email',
    title: 'Email',
    filterType: 'text',
  },
  {
    dataIndex: 'rut',
    title: 'RUT',
    width: 120,
    filterType: 'text',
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
.companies-customers-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
