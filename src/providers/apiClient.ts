/**
 * Instancia axios compartida por dataProvider y auth store — inyecta el JWT
 * (guardado en localStorage tras el login) en cada request, y limpia la sesión
 * ante un 401 (token vencido o inválido).
 */
import axios, { type AxiosError } from 'axios';

export const TOKEN_KEY = 'middleware-pfalimentos-token';
export const USER_KEY = 'middleware-pfalimentos-user';

export interface NormalizedError {
  message: string;
  statusCode: number;
}

export function normalizeError(error: unknown): NormalizedError {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ message?: string }>;
    const statusCode = axiosErr.response?.status ?? 0;
    const message =
      axiosErr.response?.data?.message ??
      axiosErr.message ??
      'Error de conexión';
    return { message, statusCode };
  }
  if (error instanceof Error) {
    return { message: error.message, statusCode: 0 };
  }
  return { message: String(error), statusCode: 0 };
}

export const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ??
    'https://api.middleware-pfalimentos-node.test',
});

// Request interceptor: attach Bearer token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle 401 → clear session + redirect
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      // Avoid redirect loops — only redirect if not already on /login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(normalizeError(error));
  },
);
