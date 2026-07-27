<template>
  <div class="attribute-options-values-page">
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
            <span class="table-title">Valores de Opciones</span>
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
import { useRouter } from 'vue-router';
import { message, Modal } from 'ant-design-vue';
import ResourceTable from '@/components/ResourceTable.vue';
import SyncPanel from '@/components/SyncPanel.vue';
import MigrationStatusTag from '@/components/MigrationStatusTag.vue';
import { useTable } from '@/composables/useTable';
import { deleteRecord } from '@/providers/dataProvider';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';
import { MIGRATION_STATUS_FILTER_OPTIONS } from '@/components/MigrationStatusTag.vue';

interface AttributeOptionValueRecord extends BaseRecord {
  attribute_erp_id?: string;
  value?: string;
  opcion_erp_id?: string;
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
} = useTable<AttributeOptionValueRecord>('attribute-options-options');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<AttributeOptionValueRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'attribute_erp_id',
    title: 'Atributo ERP ID',
    filterType: 'text',
  },
  {
    dataIndex: 'value',
    title: 'Valor',
    filterType: 'text',
  },
  {
    dataIndex: 'opcion_erp_id',
    title: 'Opción ERP ID',
    filterType: 'text',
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
  router.push({ name: 'attribute-options-options-edit', params: { id: record.id } });
}

function handleDelete(record: BaseRecord) {
  Modal.confirm({
    title: 'Eliminar valor',
    content: `¿Estás seguro de eliminar el valor "${(record as AttributeOptionValueRecord).value || record.id}"?`,
    okText: 'Eliminar',
    okType: 'danger',
    cancelText: 'Cancelar',
    onOk: async () => {
      try {
        await deleteRecord('attribute-options-options', record.id);
        message.success('Valor eliminado correctamente');
        refresh();
      } catch (err: any) {
        message.error(err?.message || 'Error al eliminar el valor');
      }
    },
  });
}
</script>

<style scoped>
.attribute-options-values-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
