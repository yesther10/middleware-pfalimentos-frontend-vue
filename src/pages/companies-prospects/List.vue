<template>
  <div class="companies-prospects-page">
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
            <span class="table-title">Prospectos</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="companies-prospects" />
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import ResourceTable from '@/components/ResourceTable.vue';
import SyncPanel from '@/components/SyncPanel.vue';
import { useTable } from '@/composables/useTable';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface CompaniesProspectRecord extends BaseRecord {
  company_name?: string;
  company_rut?: string;
  company_email?: string;
  comuna?: string;
  region_name?: string;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CompaniesProspectRecord>('companies-prospects');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CompaniesProspectRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'company_name',
    title: 'Nombre Empresa',
    filterType: 'text',
  },
  {
    dataIndex: 'company_rut',
    title: 'RUT Empresa',
    width: 140,
    filterType: 'text',
  },
  {
    dataIndex: 'company_email',
    title: 'Email Empresa',
    filterType: 'text',
  },
  {
    dataIndex: 'comuna',
    title: 'Comuna',
    filterType: 'text',
  },
  {
    dataIndex: 'region_name',
    title: 'Región',
    filterType: 'text',
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.companies-prospects-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
