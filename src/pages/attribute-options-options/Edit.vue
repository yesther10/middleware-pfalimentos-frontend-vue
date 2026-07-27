<template>
  <div class="attribute-options-values-edit-page">
    <a-card title="Editar Valor de Opción" :loading="loading">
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

const { record, loading, saving, getOne, update } = useForm('attribute-options-options');

const fields = [
  { name: 'attribute_erp_id', label: 'Atributo ERP ID', type: 'text' as const },
  { name: 'value', label: 'Valor', type: 'text' as const },
  { name: 'opcion_erp_id', label: 'Opción ERP ID', type: 'text' as const },
];

onMounted(() => {
  getOne(id);
});

async function handleSubmit(values: Record<string, any>) {
  try {
    await update(id, values);
    message.success('Valor actualizado correctamente');
    router.push('/attribute-options-options');
  } catch (err: any) {
    message.error(err?.message || 'Error al actualizar el valor');
  }
}

function handleCancel() {
  router.push('/attribute-options-options');
}
</script>

<style scoped>
.attribute-options-values-edit-page {
  width: 100%;
  max-width: 700px;
}
</style>
