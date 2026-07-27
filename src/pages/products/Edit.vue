<template>
  <div class="products-edit-page">
    <a-card title="Editar Producto" :loading="loading">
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

const { record, loading, saving, getOne, update } = useForm('products');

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

onMounted(() => {
  getOne(id);
});

async function handleSubmit(values: Record<string, any>) {
  try {
    await update(id, values);
    message.success('Producto actualizado correctamente');
    router.push('/products');
  } catch (err: any) {
    message.error(err?.message || 'Error al actualizar el producto');
  }
}

function handleCancel() {
  router.push('/products');
}
</script>

<style scoped>
.products-edit-page {
  width: 100%;
  max-width: 700px;
}
</style>
