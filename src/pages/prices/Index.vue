<template>
  <div class="prices-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <a-card title="Precios">
          <template #extra>
            <a-space>
              <a-select
                v-model:value="selectedOffice"
                placeholder="Seleccionar oficina"
                style="width: 240px"
                :allow-clear="true"
                @change="handleOfficeChange"
              >
                <a-select-option
                  v-for="office in offices"
                  :key="office"
                  :value="office"
                >
                  {{ office }}
                </a-select-option>
              </a-select>
              <a-button
                type="primary"
                :loading="isSyncing"
                :disabled="isSyncing"
                @click="handleSyncAll"
              >
                <template #icon><SyncOutlined /></template>
                Sincronizar todas las oficinas
              </a-button>
            </a-space>
          </template>

          <ResourceTable
            v-if="selectedOffice"
            :columns="columns"
            :data="data"
            :total="total"
            :loading="loading"
            :pagination="paginationValue"
            @change="onChange"
            @set-filters="handleSetFilters"
          >
            <template #toolbar>
              <span class="table-title">Precios</span>
            </template>
          </ResourceTable>

          <div v-else class="no-selection">
            <a-empty description="Seleccione una oficina para ver los precios" />
          </div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { SyncOutlined } from '@ant-design/icons-vue';
import ResourceTable from '@/components/ResourceTable.vue';
import { useTable } from '@/composables/useTable';
import { useSync } from '@/composables/useSync';
import { apiClient } from '@/providers/apiClient';
import type { ResourceColumn, BaseRecord, CrudFilter } from '@/types';

interface PriceRecord extends BaseRecord {
  codigo_cliente?: string;
  sku?: string;
  precio_base?: number;
  precio_oferta?: number;
  fecha_inicio?: string;
  fecha_fin?: string;
}

const offices = ref<string[]>([]);
const selectedOffice = ref<string | undefined>();

const {
  data,
  total,
  loading,
  pagination: { current, pageSize },
  onChange,
  setFilters,
} = useTable<PriceRecord>('prices', {
  extraParams: computed(() =>
    selectedOffice.value ? { oficina: selectedOffice.value } : undefined,
  ),
  enabled: computed(() => !!selectedOffice.value),
});

const { isSyncing, trigger } = useSync('prices');

const paginationValue = computed(() => ({
  current: current.value,
  pageSize: pageSize.value,
}));

const columns: ResourceColumn<PriceRecord>[] = [
  {
    dataIndex: 'codigo_cliente',
    title: 'Código Cliente',
  },
  {
    dataIndex: 'sku',
    title: 'SKU',
  },
  {
    dataIndex: 'precio_base',
    title: 'Precio Base',
  },
  {
    dataIndex: 'precio_oferta',
    title: 'Precio Oferta',
  },
  {
    dataIndex: 'fecha_inicio',
    title: 'Fecha Inicio',
  },
  {
    dataIndex: 'fecha_fin',
    title: 'Fecha Fin',
  },
];

onMounted(() => {
  apiClient.get<{ offices: string[] }>('/prices/offices')
    .then(({ data }) => {
      offices.value = data.offices;
    })
    .catch(() => {
      offices.value = [];
    });
});

function handleOfficeChange() {
  // Reset pagination to first page when office changes
  onChange({ current: 1, pageSize: pageSize.value });
}

function handleSetFilters(filters: CrudFilter[]) {
  setFilters(filters);
}

function handleSyncAll() {
  trigger();
}
</script>

<style scoped>
.prices-page {
  width: 100%;
}

.table-title {
  font-size: 18px;
  font-weight: 600;
}

.no-selection {
  padding: 48px 0;
}
</style>
