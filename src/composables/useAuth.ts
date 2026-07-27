/**
 * Composable que envuelve el store de autenticación.
 * Proporciona una interfaz limpia para componentes y enrutador.
 */
import { useAuthStore } from '@/stores/auth';
import type { User } from '@/types/auth';

export interface UseAuthReturn {
  user: Readonly<import('vue').ComputedRef<User | null>>;
  isAuthenticated: import('vue').ComputedRef<boolean>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  check: () => void;
}

export function useAuth(): UseAuthReturn {
  const store = useAuthStore();

  return {
    user: store.currentUser,
    isAuthenticated: store.isAuthenticated,
    login: store.login,
    logout: store.logout,
    check: store.check,
  };
}
