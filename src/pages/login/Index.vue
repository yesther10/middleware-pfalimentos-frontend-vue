<template>
  <div class="login-page">
    <a-card title="PF Alimentos — Panel de Administración" class="login-card">
      <a-form
        :model="formState"
        :rules="rules"
        @finish="handleLogin"
        autocomplete="off"
      >
        <a-form-item name="email" label="Email">
          <a-input v-model:value="formState.email" placeholder="usuario@ejemplo.cl" />
        </a-form-item>
        <a-form-item name="password" label="Contraseña">
          <a-input-password v-model:value="formState.password" placeholder="••••••••" />
        </a-form-item>

        <a-alert
          v-if="errorMsg"
          :message="errorMsg"
          type="error"
          show-icon
          closable
          @close="errorMsg = ''"
          style="margin-bottom: 16px"
        />

        <a-form-item>
          <a-button type="primary" html-type="submit" :loading="submitting" block>
            {{ submitting ? 'Ingresando...' : 'Ingresar' }}
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import type { Rule } from 'ant-design-vue/es/form';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const formState = reactive({
  email: '',
  password: '',
});

const submitting = ref(false);
const errorMsg = ref('');

const rules: Record<string, Rule[]> = {
  email: [
    { required: true, message: 'El email es requerido', trigger: 'blur' },
    { type: 'email', message: 'Ingresá un email válido', trigger: 'blur' },
  ],
  password: [
    { required: true, message: 'La contraseña es requerida', trigger: 'blur' },
    { min: 4, message: 'Mínimo 4 caracteres', trigger: 'blur' },
  ],
};

async function handleLogin() {
  submitting.value = true;
  errorMsg.value = '';

  try {
    await authStore.login(formState.email, formState.password);
    const redirect = (route.query.redirect as string) || '/dashboard';
    router.push(redirect);
  } catch (err: any) {
    errorMsg.value = err?.message || 'Error de conexión';
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f0f2f5;
}
.login-card {
  width: 400px;
}
</style>
