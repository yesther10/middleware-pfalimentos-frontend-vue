import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuth } from '../useAuth';
import { useAuthStore } from '@/stores/auth';

// Mock the apiClient so the auth store can be tested without real HTTP
vi.mock('@/providers/apiClient', () => ({
  TOKEN_KEY: 'middleware-pfalimentos-token',
  USER_KEY: 'middleware-pfalimentos-user',
  normalizeError: vi.fn((error: any) => ({
    message: error?.message ?? 'Error de conexión',
    statusCode: 0,
  })),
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

describe('useAuth', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
  });

  it('should return user, isAuthenticated, login, logout, and check', () => {
    const auth = useAuth();
    const store = useAuthStore();

    // Returns the store's current values
    expect(auth.isAuthenticated).toBe(false);
    expect(auth.user).toBeNull();
    expect(typeof auth.login).toBe('function');
    expect(typeof auth.logout).toBe('function');
    expect(typeof auth.check).toBe('function');

    // Delegates to the same store functions
    expect(auth.login).toBe(store.login);
    expect(auth.logout).toBe(store.logout);
    expect(auth.check).toBe(store.check);
  });

  it('check() restores session from localStorage by delegating to store', () => {
    localStorage.setItem('middleware-pfalimentos-token', 'restored-token');
    localStorage.setItem(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'restored@test.com', name: 'Restored' }),
    );

    const auth = useAuth();
    const store = useAuthStore();

    // Before check, store is unauthenticated
    expect(store.isAuthenticated).toBe(false);

    auth.check();

    // After check, store is authenticated
    expect(store.isAuthenticated).toBe(true);
    expect(store.user).toEqual({ email: 'restored@test.com', name: 'Restored' });
    expect(store.token).toBe('restored-token');
  });

  it('login() delegates to store and updates underlying store state', async () => {
    const { apiClient } = await import('@/providers/apiClient');
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue({
      data: {
        access_token: 'login-token',
        user: { email: 'a@b.com', name: 'A' },
      },
    });

    const auth = useAuth();
    const store = useAuthStore();

    await auth.login('a@b.com', 'pass');

    expect(store.isAuthenticated).toBe(true);
    expect(store.user).toEqual({ email: 'a@b.com', name: 'A' });
  });
});
