<template>
  <div class="reports-customers-companies-credentials-page">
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
            <span class="table-title">Credenciales Clientes</span>
          </template>
        </ResourceTable>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import ResourceTable from '@/components/ResourceTable.vue';
import { useTable } from '@/composables/useTable';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface CustomersCompaniesCredentialRecord extends BaseRecord {
  customer_id?: string | number;
  firstname?: string;
  lastname?: string;
  customer_email?: string;
  customer_magento_id?: string | number;
  rut_company?: string;
  company_name?: string;
  company_magento_id?: string | number;
  credential_email?: string;
  credential_status?: string;
  credential_magento_id?: string | number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CustomersCompaniesCredentialRecord>('reports-customers-companies-credentials');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CustomersCompaniesCredentialRecord>[] = [
  {
    dataIndex: 'customer_id',
    title: 'Customer ID',
    width: 100,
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
    dataIndex: 'customer_email',
    title: 'Email Cliente',
    filterType: 'text',
  },
  {
    dataIndex: 'customer_magento_id',
    title: 'Magento ID Cliente',
    width: 140,
  },
  {
    dataIndex: 'rut_company',
    title: 'RUT Empresa',
    width: 130,
    filterType: 'text',
  },
  {
    dataIndex: 'company_name',
    title: 'Empresa',
    filterType: 'text',
  },
  {
    dataIndex: 'company_magento_id',
    title: 'Magento ID Empresa',
    width: 140,
  },
  {
    dataIndex: 'credential_email',
    title: 'Email Credencial',
    filterType: 'text',
  },
  {
    dataIndex: 'credential_status',
    title: 'Estado Credencial',
    width: 140,
    filterType: 'text',
  },
  {
    dataIndex: 'credential_magento_id',
    title: 'Magento ID Credencial',
    width: 150,
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.reports-customers-companies-credentials-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
