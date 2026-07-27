/**
 * Route guards del panel de administración.
 * beforeEach: verifica autenticación para rutas protegidas.
 */
import type { Router } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

export function registerGuards(router: Router): void {
  router.beforeEach((to, _from, next) => {
    const authStore = useAuthStore();

    // Ensure auth state is initialized from localStorage
    if (!authStore.isAuthenticated) {
      authStore.check();
    }

    const requiresAuth = to.meta?.authRequired !== false;

    if (requiresAuth && !authStore.isAuthenticated) {
      // Redirect to login if not authenticated
      next({ name: 'login', query: { redirect: to.fullPath } });
    } else if (to.name === 'login' && authStore.isAuthenticated) {
      // Redirect to dashboard if already authenticated
      next({ name: 'dashboard' });
    } else {
      next();
    }
  });
}
