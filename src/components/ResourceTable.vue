<template>
  <div class="resource-table">
    <div v-if="$slots.toolbar || onCreate" class="table-toolbar">
      <div class="toolbar-left">
        <slot name="toolbar" />
      </div>
      <div class="toolbar-right">
        <a-button v-if="onCreate" type="primary" @click="onCreate">
          <PlusOutlined />
          Nuevo
        </a-button>
      </div>
    </div>

    <a-table
      :columns="mergedColumns"
      :data-source="data"
      :row-key="(record: BaseRecord) => record.id"
      :loading="loading"
      :pagination="paginationProps"
      @change="handleTableChange"
    >
      <template #customFilterDropdown="{ column, confirm, clearFilters }">
        <div class="filter-dropdown">
          <template v-if="column.filterType === 'text'">
            <a-input
              v-model:value="filterValues[column.dataIndex]"
              :placeholder="`Buscar ${column.title}`"
              style="width: 200px"
              @press-enter="handleFilterConfirm(column, confirm)"
            />
            <div class="filter-dropdown-actions">
              <a-button
                type="primary"
                size="small"
                @click="handleFilterConfirm(column, confirm)"
              >
                Buscar
              </a-button>
              <a-button
                size="small"
                @click="handleFilterReset(column, clearFilters)"
              >
                Reset
              </a-button>
            </div>
          </template>
          <template v-else-if="column.filterType === 'select'">
            <a-select
              v-model:value="filterValues[column.dataIndex]"
              style="width: 200px"
              :allow-clear="true"
              :placeholder="`Seleccionar ${column.title}`"
              @change="(value: any) => handleFilterSelect(column, confirm, value)"
            >
              <a-select-option
                v-for="opt in column.filterOptions ?? []"
                :key="String(opt.value)"
                :value="opt.value"
              >
                {{ opt.label }}
              </a-select-option>
            </a-select>
          </template>
        </div>
      </template>

      <template #emptyText>
        <a-empty :description="loading ? 'Cargando...' : 'Sin datos'" />
      </template>

      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === '__actions__'">
          <a-space>
            <a-button
              type="link"
              size="small"
              @click="$emit('edit', record)"
            >
              <EditOutlined />
            </a-button>
            <a-button
              type="link"
              danger
              size="small"
              @click="$emit('delete', record)"
            >
              <DeleteOutlined />
            </a-button>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons-vue';
import type { BaseRecord, CrudFilter, ResourceColumn } from '@/types';

interface ActiveFilter {
  field: string;
  operator: CrudFilter['operator'];
  value: string | number;
}

interface ResourceTableProps {
  columns: ResourceColumn[];
  data: BaseRecord[];
  total: number;
  loading: boolean;
  pagination: { current: number; pageSize: number };
  withActions?: boolean;
  actionComponent?: any;
  onCreate?: () => void;
}

const props = withDefaults(defineProps<ResourceTableProps>(), {
  withActions: false,
});

const emit = defineEmits<{
  (e: 'change', payload: { current: number; pageSize: number }): void;
  (e: 'setFilters', filters: CrudFilter[]): void;
  (e: 'edit', record: BaseRecord): void;
  (e: 'delete', record: BaseRecord): void;
}>();

// ── Pagination ──

const paginationProps = computed(() => ({
  current: props.pagination.current,
  pageSize: props.pagination.pageSize,
  total: props.total,
  showSizeChanger: true,
  showTotal: (total: number, range: [number, number]) =>
    `${range[0]}-${range[1]} de ${total} registros`,
  pageSizeOptions: ['10', '20', '50', '100'],
}));

function handleTableChange(pag: { current: number; pageSize: number }) {
  emit('change', { current: pag.current, pageSize: pag.pageSize });
}

// ── Columns ──

const mergedColumns = computed(() => {
  const cols: any[] = props.columns.map((col) => ({
    ...col,
    dataIndex: col.dataIndex as string,
    customRender: col.render,
    customFilterDropdown: !!(col.filterType),
    filterType: col.filterType,
    filterOptions: col.filterOptions,
  }));

  if (props.withActions) {
    cols.push({
      key: '__actions__',
      title: 'Acciones',
      width: 120,
    });
  }

  return cols;
});

// ── Filters ──

const filterValues = reactive<Record<string, any>>({});
const activeFilters = reactive<Record<string, ActiveFilter>>({});

function emitSetFilters() {
  const filters = Object.values(activeFilters);
  emit('setFilters', filters);
}

function handleFilterConfirm(column: any, confirm: () => void) {
  const value = filterValues[column.dataIndex];

  if (value !== undefined && value !== null && value !== '') {
    activeFilters[column.dataIndex] = {
      field: column.dataIndex,
      operator: 'contains',
      value: String(value),
    };
  } else {
    delete activeFilters[column.dataIndex];
  }

  emitSetFilters();
  confirm();
}

function handleFilterReset(column: any, clearFilters: () => void) {
  delete filterValues[column.dataIndex];
  delete activeFilters[column.dataIndex];
  emitSetFilters();
  clearFilters();
}

function handleFilterSelect(column: any, confirm: () => void, value: any) {
  filterValues[column.dataIndex] = value;

  if (value !== undefined && value !== null && value !== '') {
    activeFilters[column.dataIndex] = {
      field: column.dataIndex,
      operator: 'eq',
      value: value,
    };
  } else {
    delete activeFilters[column.dataIndex];
  }

  emitSetFilters();
  confirm();
}
</script>

<style scoped>
.resource-table {
  width: 100%;
}

.table-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  gap: 12px;
}

.toolbar-left,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-dropdown {
  padding: 8px;
}

.filter-dropdown-actions {
  margin-top: 8px;
  display: flex;
  gap: 4px;
}
</style>
