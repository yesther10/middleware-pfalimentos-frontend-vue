<template>
  <div class="attribute-options-attributes-page">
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
            <span class="table-title">Opciones de Atributos</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="attribute-options" />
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

interface AttributeOptionsAttributeRecord extends BaseRecord {
  erp_id?: string;
  attribute_code?: string;
}

const { data, total, loading, pagination: { current, pageSize }, onChange, setFilters } = useTable<AttributeOptionsAttributeRecord>('attribute-options-attributes');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<AttributeOptionsAttributeRecord>[] = [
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
    dataIndex: 'attribute_code',
    title: 'Código Atributo',
    filterType: 'text',
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}
</script>

<style scoped>
.attribute-options-attributes-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
