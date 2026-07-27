<template>
  <a-card class="sync-panel" :title="`Sincronización: ${domain}`">
    <template #extra>
      <a-tag v-if="syncState === 'syncing'" color="processing">Sincronizando</a-tag>
      <a-tag v-else-if="syncState === 'success'" color="success">Completado</a-tag>
      <a-tag v-else-if="syncState === 'failed'" color="error">Error</a-tag>
      <a-tag v-else-if="syncState === 'timeout'" color="warning">Time out</a-tag>
    </template>

    <!-- Sync All button -->
    <div class="sync-actions">
      <a-button
        type="primary"
        :loading="isSyncing"
        :disabled="isSyncing"
        @click="handleSyncAll"
      >
        <template #icon><SyncOutlined /></template>
        Sincronizar Todo
      </a-button>
    </div>

    <!-- Last run info -->
    <div v-if="lastRun" class="last-run-info">
      <template v-if="lastRun.status === 'success'">
        <CheckCircleOutlined class="text-success" />
        <span>Última sincronización: {{ formatDate(lastRun.finishedAt) }}</span>
      </template>
      <template v-else-if="lastRun.status === 'failed'">
        <CloseCircleOutlined class="text-danger" />
        <span>Error: {{ lastRun.failedReason || 'Error desconocido' }}</span>
      </template>
      <template v-else>
        <span class="text-muted">Sin sincronizaciones previas</span>
      </template>
    </div>

    <!-- Loading state -->
    <div v-if="isSyncing" class="sync-loading">
      <a-spin>
        <template #icon><LoadingOutlined style="font-size: 24px" /></template>
      </a-spin>
      <span>Sincronizando...</span>
    </div>

    <!-- Error message -->
    <a-alert
      v-if="error"
      :message="error"
      type="error"
      show-icon
      closable
      class="sync-error"
    />

    <!-- Sync steps -->
    <a-list
      v-if="steps.length > 0"
      :data-source="steps"
      size="small"
      :loading="steps.length === 0 && isSyncing"
      item-layout="horizontal"
    >
      <template #renderItem="{ item }">
        <a-list-item>
          <div class="step-item">
            <span class="step-name">{{ item.label }}</span>
            <div class="step-controls">
              <a-tag :color="getStepColor(item.status)">
                <template #icon>
                  <LoadingOutlined v-if="item.status === 'running'" spin />
                  <CheckCircleOutlined v-else-if="item.status === 'success'" />
                  <CloseCircleOutlined v-else-if="item.status === 'failed'" />
                </template>
                {{ getStepLabel(item.status) }}
              </a-tag>
              <a-button
                size="small"
                :disabled="isSyncing"
                @click="handleStepTrigger(item.id)"
              >
                Ejecutar
              </a-button>
            </div>
          </div>
        </a-list-item>
      </template>
    </a-list>

    <div v-else-if="!isSyncing" class="sync-empty">
      <a-empty description="No hay pasos de sincronización disponibles" />
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  SyncOutlined,
  LoadingOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons-vue';
import { useSync } from '@/composables/useSync';
import type { SyncState } from '@/composables/useSync';

const props = defineProps<{
  domain: string;
}>();

const {
  steps,
  lastRun,
  isSyncing,
  state: syncState,
  error,
  trigger,
  triggerStep,
} = useSync(props.domain);

// ── Helpers ──

function handleSyncAll() {
  trigger();
}

function handleStepTrigger(stepId: string) {
  triggerStep(stepId);
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  try {
    const date = new Date(dateStr);
    return date.toLocaleString('es-CL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

function getStepColor(status: string): string {
  switch (status) {
    case 'running': return 'processing';
    case 'success': return 'success';
    case 'failed': return 'error';
    default: return 'default';
  }
}

function getStepLabel(status: string): string {
  switch (status) {
    case 'running': return 'Ejecutando';
    case 'success': return 'Completado';
    case 'failed': return 'Falló';
    default: return 'Pendiente';
  }
}
</script>

<style scoped>
.sync-panel {
  margin-bottom: 16px;
}

.sync-actions {
  margin-bottom: 16px;
}

.last-run-info {
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.text-success {
  color: #52c41a;
}

.text-danger {
  color: #ff4d4f;
}

.text-muted {
  color: rgba(0, 0, 0, 0.45);
}

.sync-loading {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 0;
  justify-content: center;
}

.sync-error {
  margin-bottom: 12px;
}

.step-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 12px;
}

.step-name {
  flex: 1;
}

.step-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.sync-empty {
  padding: 24px 0;
}
</style>
