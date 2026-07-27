<template>
  <div class="companies-sync-report-page">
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
            <span class="table-title">Sync de Empresas</span>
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

interface CompaniesSyncRunRecord extends BaseRecord {
  started_at?: string;
  ended_at?: string;
  customers_created?: number;
  customers_reconciled?: number;
  customers_errors?: number;
  sales_reps_created?: number;
  sales_reps_errors?: number;
  companies_created?: number;
  companies_reaffirmed?: number;
  companies_create_errors?: number;
  companies_updated?: number;
  companies_update_errors?: number;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<CompaniesSyncRunRecord>('companies-sync-report');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CompaniesSyncRunRecord>[] = [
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
    dataIndex: 'customers_created',
    title: 'Clientes Creados',
    width: 130,
  },
  {
    dataIndex: 'customers_reconciled',
    title: 'Clientes Conciliados',
    width: 150,
  },
  {
    dataIndex: 'customers_errors',
    title: 'Errores Clientes',
    width: 130,
  },
  {
    dataIndex: 'sales_reps_created',
    title: 'Rep. Venta Creados',
    width: 150,
  },
  {
    dataIndex: 'sales_reps_errors',
    title: 'Errores Rep. Venta',
    width: 150,
  },
  {
    dataIndex: 'companies_created',
    title: 'Empresas Creadas',
    width: 140,
  },
  {
    dataIndex: 'companies_reaffirmed',
    title: 'Empresas Reafirmadas',
    width: 160,
  },
  {
    dataIndex: 'companies_create_errors',
    title: 'Errores Creación',
    width: 140,
  },
  {
    dataIndex: 'companies_updated',
    title: 'Empresas Actualizadas',
    width: 170,
  },
  {
    dataIndex: 'companies_update_errors',
    title: 'Errores Actualización',
    width: 170,
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.companies-sync-report-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
