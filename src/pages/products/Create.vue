<template>
  <div class="products-create-page">
    <a-card title="Nuevo Producto">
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
const { saving, create } = useForm('products');

const fields = [
  { name: 'sku', label: 'SKU', type: 'text' as const, required: true },
  { name: 'name', label: 'Nombre', type: 'text' as const, required: true },
  { name: 'attribute_set_id', label: 'Attribute Set ID', type: 'number' as const },
  {
    name: 'visibility',
    label: 'Visibilidad',
    type: 'select' as const,
    options: [
      { label: 'No visible', value: 1 },
      { label: 'Catálogo', value: 2 },
      { label: 'Búsqueda', value: 3 },
      { label: 'Catálogo y Búsqueda', value: 4 },
    ],
  },
  { name: 'codigo_linea', label: 'Código Línea', type: 'text' as const },
  { name: 'codigo_familia', label: 'Código Familia', type: 'text' as const },
  { name: 'codigo_subfamilia', label: 'Código Subfamilia', type: 'text' as const },
  {
    name: 'status',
    label: 'Estado',
    type: 'select' as const,
    options: [
      { label: 'Habilitado', value: 'enabled' },
      { label: 'Deshabilitado', value: 'disabled' },
    ],
  },
];

async function handleSubmit(values: Record<string, any>) {
  try {
    await create(values);
    message.success('Producto creado correctamente');
    router.push('/products');
  } catch (err: any) {
    message.error(err?.message || 'Error al crear el producto');
  }
}

function handleCancel() {
  router.push('/products');
}
</script>

<style scoped>
.products-create-page {
  width: 100%;
  max-width: 700px;
}
</style>
