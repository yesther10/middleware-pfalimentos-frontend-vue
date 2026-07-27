<template>
  <div class="categories-edit-page">
    <a-card title="Editar Categoría" :loading="loading">
      <ResourceForm
        v-if="record"
        :fields="fields"
        :initial-values="record"
        :saving="saving"
        :is-edit="true"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import ResourceForm from '@/components/ResourceForm.vue';
import { useForm } from '@/composables/useForm';

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const { record, loading, saving, getOne, update } = useForm('categories');

const fields = [
  { name: 'erp_id', label: 'ERP ID', type: 'text' as const },
  { name: 'name', label: 'Nombre', type: 'text' as const, required: true },
  {
    name: 'level',
    label: 'Nivel',
    type: 'select' as const,
    required: true,
    options: [
      { label: 'Línea', value: 1 },
      { label: 'Familia', value: 2 },
      { label: 'Subfamilia', value: 3 },
    ],
  },
  { name: 'parent_id', label: 'Padre ID', type: 'number' as const },
  { name: 'position', label: 'Posición', type: 'number' as const },
  { name: 'is_active', label: 'Activo', type: 'switch' as const },
];

onMounted(() => {
  getOne(id);
});

async function handleSubmit(values: Record<string, any>) {
  try {
    await update(id, values);
    message.success('Categoría actualizada correctamente');
    router.push('/categories');
  } catch (err: any) {
    message.error(err?.message || 'Error al actualizar la categoría');
  }
}

function handleCancel() {
  router.push('/categories');
}
</script>

<style scoped>
.categories-edit-page {
  width: 100%;
  max-width: 700px;
}
</style>
