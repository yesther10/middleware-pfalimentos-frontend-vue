<template>
  <div class="users-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <ResourceTable
          :columns="columns"
          :data="data"
          :total="total"
          :loading="loading"
          :pagination="paginationValue"
          :on-create="handleCreate"
          @change="onChange"
          @set-filters="handleSetFilters"
        >
          <template #toolbar>
            <span class="table-title">Usuarios</span>
          </template>
        </ResourceTable>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import ResourceTable from '@/components/ResourceTable.vue';
import { useTable } from '@/composables/useTable';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface UserRecord extends BaseRecord {
  email?: string;
  name?: string;
}

const router = useRouter();

const {
  data,
  total,
  loading,
  pagination: { current, pageSize },
  onChange,
  setFilters,
} = useTable<UserRecord>('users');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<UserRecord>[] = [
  {
    dataIndex: 'id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: 'email',
    title: 'Email',
    filterType: 'text',
  },
  {
    dataIndex: 'name',
    title: 'Nombre',
    filterType: 'text',
  },
];

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}

function handleCreate() {
  router.push({ name: 'users-create' });
}
</script>

<style scoped>
.users-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
