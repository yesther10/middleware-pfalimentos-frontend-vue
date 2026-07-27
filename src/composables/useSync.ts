/**
 * Composable para manejar el panel de sincronización.
 * Gestiona pasos, trigger, y polling del último run.
 */
import { ref, onUnmounted, type Ref } from 'vue';
import { apiClient, normalizeError } from '@/providers/apiClient';
import type { SyncStep, LastRunInfo } from '@/types/api';

type SyncState = 'idle' | 'syncing' | 'success' | 'failed' | 'timeout';

export interface UseSyncReturn {
  steps: Ref<SyncStep[]>;
  lastRun: Ref<LastRunInfo | null>;
  isSyncing: Ref<boolean>;
  state: Ref<SyncState>;
  error: Ref<string | null>;
  trigger: () => Promise<void>;
  triggerStep: (stepId: string) => Promise<void>;
}

const MAX_POLL_ATTEMPTS = 10;
const POLL_INTERVAL_MS = 2000;

export function useSync(domain: string): UseSyncReturn {
  const steps = ref<SyncStep[]>([]);
  const lastRun = ref<LastRunInfo | null>(null);
  const isSyncing = ref(false);
  const state = ref<SyncState>('idle');
  const error = ref<string | null>(null);

  let pollTimer: ReturnType<typeof setInterval> | null = null;
  let pollAttempts = 0;

  async function fetchSteps() {
    try {
      const { data } = await apiClient.get<{ steps: SyncStep[] }>(
        `/${domain}/sync/steps`,
      );
      steps.value = data.steps ?? [];
    } catch {
      // Steps are optional — fail silently
    }
  }

  async function fetchLastRun() {
    try {
      const { data } = await apiClient.get<LastRunInfo>(
        `/schedules/${domain}/last-run`,
      );
      lastRun.value = data;
    } catch {
      // Last run might not exist yet
      lastRun.value = { status: 'none', finishedAt: null };
    }
  }

  function startPolling() {
    stopPolling();
    pollAttempts = 0;
    pollTimer = setInterval(async () => {
      pollAttempts++;
      try {
        const { data } = await apiClient.get<LastRunInfo>(
          `/schedules/${domain}/last-run`,
        );
        lastRun.value = data;

        if (data.status === 'success') {
          state.value = 'success';
          isSyncing.value = false;
          stopPolling();
          return;
        }

        if (data.status === 'failed') {
          state.value = 'failed';
          isSyncing.value = false;
          stopPolling();
          return;
        }
      } catch {
        // Network error — stop polling gracefully
        error.value = 'Error de conexión';
        state.value = 'timeout';
        isSyncing.value = false;
        stopPolling();
        return;
      }

      if (pollAttempts >= MAX_POLL_ATTEMPTS) {
        state.value = 'timeout';
        isSyncing.value = false;
        stopPolling();
      }
    }, POLL_INTERVAL_MS);
  }

  function stopPolling() {
    if (pollTimer !== null) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  async function trigger() {
    if (isSyncing.value) return;

    isSyncing.value = true;
    state.value = 'syncing';
    error.value = null;

    try {
      await apiClient.post(`/${domain}/sync`);
      startPolling();
    } catch (err: any) {
      const normalized = normalizeError(err);
      error.value = normalized.message || 'Error al iniciar sincronización';
      state.value = 'failed';
      isSyncing.value = false;
    }
  }

  async function triggerStep(stepId: string) {
    try {
      await apiClient.post(`/${domain}/sync/step/${stepId}`);
      // Refresh steps after triggering a single step
      await fetchSteps();
    } catch (err: any) {
      const normalized = normalizeError(err);
      error.value = normalized.message || 'Error al ejecutar paso';
    }
  }

  // Initial fetch
  fetchSteps();
  fetchLastRun();

  // Cleanup polling on unmount
  onUnmounted(() => {
    stopPolling();
  });

  return {
    steps,
    lastRun,
    isSyncing,
    state,
    error,
    trigger,
    triggerStep,
  };
}
