<template>
  <div class="categories-create-page">
    <a-card title="Nueva Categoría">
      <ResourceForm
        :fields="fields"
        :saving="saving"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import ResourceForm from '@/components/ResourceForm.vue';
import { useForm } from '@/composables/useForm';

const router = useRouter();
const { saving, create } = useForm('categories');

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

async function handleSubmit(values: Record<string, any>) {
  try {
    await create(values);
    message.success('Categoría creada correctamente');
    router.push('/categories');
  } catch (err: any) {
    message.error(err?.message || 'Error al crear la categoría');
  }
}

function handleCancel() {
  router.push('/categories');
}
</script>

<style scoped>
.categories-create-page {
  width: 100%;
  max-width: 700px;
}
</style>
