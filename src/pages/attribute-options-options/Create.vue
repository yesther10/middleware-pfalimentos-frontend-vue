<template>
  <div class="attribute-options-values-create-page">
    <a-card title="Nuevo Valor de Opción">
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
const { saving, create } = useForm('attribute-options-options');

const fields = [
  { name: 'attribute_erp_id', label: 'Atributo ERP ID', type: 'text' as const },
  { name: 'value', label: 'Valor', type: 'text' as const },
  { name: 'opcion_erp_id', label: 'Opción ERP ID', type: 'text' as const },
];

async function handleSubmit(values: Record<string, any>) {
  try {
    await create(values);
    message.success('Valor creado correctamente');
    router.push('/attribute-options-options');
  } catch (err: any) {
    message.error(err?.message || 'Error al crear el valor');
  }
}

function handleCancel() {
  router.push('/attribute-options-options');
}
</script>

<style scoped>
.attribute-options-values-create-page {
  width: 100%;
  max-width: 700px;
}
</style>
