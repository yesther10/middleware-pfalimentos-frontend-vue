<template>
  <div class="users-create-page">
    <a-card title="Nuevo Usuario">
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
const { saving, create } = useForm('users');

const fields = [
  { name: 'name', label: 'Nombre', type: 'text' as const, required: true },
  { name: 'email', label: 'Email', type: 'text' as const, required: true },
  { name: 'password', label: 'Contraseña', type: 'password' as const, required: true },
];

async function handleSubmit(values: Record<string, any>) {
  try {
    await create(values);
    message.success('Usuario creado correctamente');
    router.push('/users');
  } catch (err: any) {
    message.error(err?.message || 'Error al crear el usuario');
  }
}

function handleCancel() {
  router.push('/users');
}
</script>

<style scoped>
.users-create-page {
  width: 100%;
  max-width: 700px;
}
</style>
