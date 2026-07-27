<template>
  <div class="products-page">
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
            <span class="table-title">Productos</span>
          </template>
        </ResourceTable>
      </a-col>
      <a-col :span="24">
        <SyncPanel domain="products" />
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

interface ProductRecord extends BaseRecord {
  sku?: string;
  name?: string;
  codigo_linea?: string;
  codigo_familia?: string;
  codigo_subfamilia?: string;
  status?: string;
  magento_id?: string;
  estado_migracion?: number;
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
} = useTable<ProductRecord>('products');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<ProductRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'sku',
    title: 'SKU',
    filterType: 'text',
  },
  {
    dataIndex: 'name',
    title: 'Nombre',
    filterType: 'text',
  },
  {
    dataIndex: 'codigo_linea',
    title: 'Cód. Línea',
  },
  {
    dataIndex: 'codigo_familia',
    title: 'Cód. Familia',
  },
  {
    dataIndex: 'codigo_subfamilia',
    title: 'Cód. Subfamilia',
  },
  {
    dataIndex: 'status',
    title: 'Estado',
    width: 100,
  },
  {
    dataIndex: 'magento_id',
    title: 'Magento ID',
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

function handleEdit(record: BaseRecord) {
  router.push({ name: 'products-edit', params: { id: record.id } });
}

function handleDelete(record: BaseRecord) {
  Modal.confirm({
    title: 'Eliminar producto',
    content: `¿Estás seguro de eliminar el producto "${(record as ProductRecord).name || record.id}"?`,
    okText: 'Eliminar',
    okType: 'danger',
    cancelText: 'Cancelar',
    onOk: async () => {
      try {
        await deleteRecord('products', record.id);
        message.success('Producto eliminado correctamente');
        refresh();
      } catch (err: any) {
        message.error(err?.message || 'Error al eliminar el producto');
      }
    },
  });
}
</script>

<style scoped>
.products-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
