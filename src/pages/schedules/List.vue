<template>
  <div class="schedules-page">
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
            <span class="table-title">Programaciones</span>
          </template>
        </ResourceTable>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { h, computed } from 'vue';
import { useRouter } from 'vue-router';
import { message, Modal, Tag } from 'ant-design-vue';
import ResourceTable from '@/components/ResourceTable.vue';
import { useTable } from '@/composables/useTable';
import { deleteRecord } from '@/providers/dataProvider';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface ScheduleRecord extends BaseRecord {
  queue_name?: string;
  cron_expression?: string;
  enabled?: boolean;
  updated_at?: string;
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
} = useTable<ScheduleRecord>('schedules');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<ScheduleRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'queue_name',
    title: 'Cola',
    filterType: 'text',
  },
  {
    dataIndex: 'cron_expression',
    title: 'Expresión Cron',
  },
  {
    dataIndex: 'enabled',
    title: 'Activo',
    width: 80,
    render: (value: boolean) =>
      value ? h(Tag, { color: 'green' }, () => 'Sí') : h(Tag, { color: 'red' }, () => 'No'),
  },
  {
    dataIndex: 'updated_at',
    title: 'Actualizado',
    width: 180,
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}

function handleEdit(record: BaseRecord) {
  router.push({ name: 'schedules-edit', params: { id: record.id } });
}

function handleDelete(record: BaseRecord) {
  Modal.confirm({
    title: 'Eliminar programación',
    content: `¿Estás seguro de eliminar la programación "${(record as ScheduleRecord).queue_name || record.id}"?`,
    okText: 'Eliminar',
    okType: 'danger',
    cancelText: 'Cancelar',
    onOk: async () => {
      try {
        await deleteRecord('schedules', record.id);
        message.success('Programación eliminada correctamente');
        refresh();
      } catch (err: any) {
        message.error(err?.message || 'Error al eliminar la programación');
      }
    },
  });
}
</script>

<style scoped>
.schedules-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
