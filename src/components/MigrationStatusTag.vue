<template>
  <a-tag :color="mapped?.color ?? 'default'">
    {{ mapped?.label ?? 'Desconocido' }}
  </a-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  value: number;
}>();

const STATUS_MAP: Record<number, { label: string; color: string }> = {
  0: { label: 'Migrado', color: 'green' },
  1: { label: 'Nuevo', color: 'blue' },
  2: { label: 'Actualizado', color: 'orange' },
  3: { label: 'Movido', color: 'purple' },
  4: { label: 'Destruir', color: 'red' },
  5: { label: 'Destruido', color: 'default' },
};

const mapped = computed(() => STATUS_MAP[props.value] ?? null);
</script>

<script lang="ts">
export const MIGRATION_STATUS_FILTER_OPTIONS = [
  { label: 'Migrado', value: 0 },
  { label: 'Nuevo', value: 1 },
  { label: 'Actualizado', value: 2 },
  { label: 'Movido', value: 3 },
  { label: 'Destruir', value: 4 },
  { label: 'Destruido', value: 5 },
];
</script>
