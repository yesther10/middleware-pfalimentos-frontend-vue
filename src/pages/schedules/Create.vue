<template>
  <div class="schedules-create-page">
    <a-card title="Nueva Programación">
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
const { saving, create } = useForm('schedules');

const QUEUE_OPTIONS = [
  { label: 'Categorías', value: 'categories' },
  { label: 'Opciones de Atributos', value: 'attribute-options' },
  { label: 'Productos', value: 'products' },
  { label: 'Stock', value: 'stock' },
  { label: 'Frecuencias', value: 'frequencies' },
  { label: 'Empresas', value: 'companies' },
  { label: 'Prospectos', value: 'companies-prospects' },
  { label: 'Credenciales', value: 'credentials' },
  { label: 'Crédito', value: 'credit' },
  { label: 'Notas de Crédito', value: 'credit-notes' },
  { label: 'Grupos de Clientes', value: 'customer-groups' },
  { label: 'Órdenes', value: 'orders' },
  { label: 'Precios', value: 'prices' },
];

const fields = [
  {
    name: 'queue_name',
    label: 'Cola',
    type: 'select' as const,
    required: true,
    options: QUEUE_OPTIONS,
  },
  { name: 'cron_expression', label: 'Expresión Cron', type: 'text' as const, required: true },
  { name: 'enabled', label: 'Activo', type: 'switch' as const },
];

async function handleSubmit(values: Record<string, any>) {
  try {
    await create(values);
    message.success('Programación creada correctamente');
    router.push('/schedules');
  } catch (err: any) {
    message.error(err?.message || 'Error al crear la programación');
  }
}

function handleCancel() {
  router.push('/schedules');
}
</script>

<style scoped>
.schedules-create-page {
  width: 100%;
  max-width: 700px;
}
</style>
