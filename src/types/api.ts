/**
 * Tipos compartidos para respuestas de la API REST de NestJS.
 */

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface LastRunInfo {
  status: 'success' | 'failed' | 'none';
  finishedAt: string | null;
  failedReason?: string;
}

export interface DashboardMetrics {
  successCount24h: number;
  errorCount24h: number;
  runningCount: number;
  totalRuns24h: number;
  activeSchedules: number;
  pendingByDomain: Array<{ domain: string; label: string; pending: number }>;
  recentErrors: ProcessLogRow[];
}

export interface SyncStep {
  id: string;
  name: string;
  label: string;
  order: number;
  status: 'pending' | 'running' | 'success' | 'failed';
}

export interface SyncStatus {
  steps: SyncStep[];
  running: boolean;
}

export interface ProcessLogRow {
  id: string | number;
  message: string;
  timestamp: string;
  level?: string;
  context?: string;
}
