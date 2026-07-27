<template>
  <div class="categories-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <ResourceTable
          :columns="columns"
          :data="data"
          :total="total"
          :loading="loading"
          :pagination="paginationValue"
          with-actions
          @change="onChange"
          @set-filters="handleSetFilters"
          @edit="handleEdit"
          @delete="handleDelete"
        >
          <template #toolbar>
            <span class="table-title">Categorías</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="categories" />
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import { useRouter } from 'vue-router';
import { message, Modal } from 'ant-design-vue';
import ResourceTable from '@/components/ResourceTable.vue';
import SyncPanel from '@/components/SyncPanel.vue';
import MigrationStatusTag from '@/components/MigrationStatusTag.vue';
import { useTable } from '@/composables/useTable';
import { deleteRecord } from '@/providers/dataProvider';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';
import { MIGRATION_STATUS_FILTER_OPTIONS } from '@/components/MigrationStatusTag.vue';

interface CategoryRecord extends BaseRecord {
  name?: string;
  description?: string;
  active?: boolean;
  migrationStatus?: number;
}

const router = useRouter();

const {
  data,
  total,
  loading,
  pagination: { current, pageSize },
  onChange,
  setFilters,
  refresh,
} = useTable<CategoryRecord>('categories');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<CategoryRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'name',
    title: 'Nombre',
    filterType: 'text',
  },
  {
    dataIndex: 'description',
    title: 'Descripción',
  },
  {
    dataIndex: 'migrationStatus',
    title: 'Estado Migración',
    width: 150,
    filterType: 'select',
    filterOptions: MIGRATION_STATUS_FILTER_OPTIONS,
    render: (value: number) => h(MigrationStatusTag, { value }),
  },
];

// ── Handlers ──

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}

function handleEdit(record: BaseRecord) {
  router.push({ name: 'categories-edit', params: { id: record.id } });
}

function handleDelete(record: BaseRecord) {
  Modal.confirm({
    title: 'Eliminar categoría',
    content: `¿Estás seguro de eliminar la categoría "${(record as CategoryRecord).name || record.id}"?`,
    okText: 'Eliminar',
    okType: 'danger',
    cancelText: 'Cancelar',
    onOk: async () => {
      try {
        await deleteRecord('categories', record.id);
        message.success('Categoría eliminada correctamente');
        refresh();
      } catch (err: any) {
        message.error(err?.message || 'Error al eliminar la categoría');
      }
    },
  });
}
</script>

<style scoped>
.categories-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
