/**
 * Pinia store para autenticación.
 * Persiste token y user en localStorage con claves específicas del proyecto
 * para evitar colisiones con otras apps en el mismo dominio.
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { apiClient, TOKEN_KEY, USER_KEY, normalizeError } from '@/providers/apiClient';
import type { User, LoginResponse } from '@/types/auth';
import { message } from 'ant-design-vue';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const user = ref<User | null>(null);

  const isAuthenticated = computed(() => !!token.value);
  const currentUser = computed(() => user.value);

  async function login(email: string, password: string) {
    try {
      const { data } = await apiClient.post<LoginResponse>('/auth/login', {
        email,
        password,
      });

      token.value = data.access_token;
      user.value = data.user;

      localStorage.setItem(TOKEN_KEY, data.access_token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    } catch (error) {
      const normalized = normalizeError(error);
      // Re-throw with a user-friendly message for the login form
      throw new Error(
        normalized.statusCode === 401
          ? 'Credenciales inválidas'
          : normalized.message || 'Error de conexión',
      );
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  function check() {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (storedToken && storedUser) {
      try {
        token.value = storedToken;
        user.value = JSON.parse(storedUser) as User;
      } catch {
        // Corrupted user data — clear session
        logout();
      }
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    currentUser,
    login,
    logout,
    check,
  };
});
