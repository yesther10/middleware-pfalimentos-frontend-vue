import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuthStore } from '../auth';

// Mock apiClient and constants from @/providers/apiClient
vi.mock('@/providers/apiClient', () => ({
  TOKEN_KEY: 'middleware-pfalimentos-token',
  USER_KEY: 'middleware-pfalimentos-user',
  normalizeError: vi.fn((error: any) => {
    if (error?.response?.status === 401) {
      return { message: 'Credenciales inválidas', statusCode: 401 };
    }
    return { message: error?.message ?? 'Error de conexión', statusCode: 0 };
  }),
  apiClient: {
    post: vi.fn(),
    get: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
  },
}));

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should initialize with no token and no user', () => {
    const store = useAuthStore();
    expect(store.token).toBeNull();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
  });

  it('login() should call POST /auth/login, store token and user', async () => {
    const { apiClient } = await import('@/providers/apiClient');
    const mockResponse = {
      data: {
        access_token: 'test-token-123',
        user: { email: 'admin@test.com', name: 'Admin' },
      },
    };
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);

    const store = useAuthStore();
    await store.login('admin@test.com', 'password');

    expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
      email: 'admin@test.com',
      password: 'password',
    });
    expect(store.token).toBe('test-token-123');
    expect(store.user).toEqual({ email: 'admin@test.com', name: 'Admin' });
    expect(store.isAuthenticated).toBe(true);
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'middleware-pfalimentos-token',
      'test-token-123',
    );
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'admin@test.com', name: 'Admin' }),
    );
  });

  it('logout() should clear token and user', async () => {
    // Start with an authenticated state
    const { apiClient } = await import('@/providers/apiClient');
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue({
      data: {
        access_token: 'test-token',
        user: { email: 'admin@test.com', name: 'Admin' },
      },
    });

    const store = useAuthStore();
    await store.login('admin@test.com', 'password');
    expect(store.isAuthenticated).toBe(true);

    store.logout();
    expect(store.token).toBeNull();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(localStorage.removeItem).toHaveBeenCalledWith('middleware-pfalimentos-token');
    expect(localStorage.removeItem).toHaveBeenCalledWith('middleware-pfalimentos-user');
  });

  it('check() should restore from localStorage', () => {
    // Set up localStorage manually (simulating a previous session)
    localStorage.setItem('middleware-pfalimentos-token', 'stored-token');
    localStorage.setItem(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'stored@test.com', name: 'Stored' }),
    );

    const store = useAuthStore();
    expect(store.isAuthenticated).toBe(false); // not yet checked

    store.check();
    expect(store.token).toBe('stored-token');
    expect(store.user).toEqual({ email: 'stored@test.com', name: 'Stored' });
    expect(store.isAuthenticated).toBe(true);
  });

  it('isAuthenticated should reflect token presence', () => {
    const store = useAuthStore();
    expect(store.isAuthenticated).toBe(false);

    // Directly set the token ref
    store.token = 'some-token';
    expect(store.isAuthenticated).toBe(true);

    store.token = null;
    expect(store.isAuthenticated).toBe(false);
  });

  it('should handle corrupted JSON in localStorage gracefully', () => {
    localStorage.setItem('middleware-pfalimentos-token', 'some-token');
    localStorage.setItem('middleware-pfalimentos-user', 'not-valid-json');

    const store = useAuthStore();
    store.check();
    // Should clear session when user data is corrupted
    expect(store.token).toBeNull();
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
  });

  it('login() should throw with invalid credentials message on 401', async () => {
    const { apiClient } = await import('@/providers/apiClient');
    const axiosError = {
      response: { status: 401, data: { message: 'Unauthorized' } },
      isAxiosError: true,
      message: 'Request failed with status code 401',
    };
    (apiClient.post as ReturnType<typeof vi.fn>).mockRejectedValue(axiosError);

    const store = useAuthStore();
    await expect(store.login('wrong@test.com', 'wrong')).rejects.toThrow(
      'Credenciales inválidas',
    );
    expect(store.isAuthenticated).toBe(false);
  });

  it('login() should propagate the actual error message on network failure', async () => {
    const { apiClient } = await import('@/providers/apiClient');
    const networkError = new Error('Network Error');
    (apiClient.post as ReturnType<typeof vi.fn>).mockRejectedValue(networkError);

    const store = useAuthStore();
    // The store re-throws normalizeError(...) which for a non-401 Error
    // returns { message: error.message, statusCode: 0 }, then throws that message.
    await expect(store.login('admin@test.com', 'password')).rejects.toThrow(
      'Network Error',
    );
    expect(store.isAuthenticated).toBe(false);
  });
});
