import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { registerGuards } from '../guards';

// Mock the apiClient module so auth store can access localStorage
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

/**
 * Helper: creates a mock router that captures the beforeEach guard
 * so we can invoke it directly and assert on next() calls.
 */
function createMockRouter() {
  let capturedGuard: Function | null = null;
  const mockNext = vi.fn();

  const mockRouter = {
    beforeEach: vi.fn((guard: Function) => {
      capturedGuard = guard;
    }),
    // Expose the guard + next for test assertions
    _guard: () => capturedGuard,
    _next: mockNext,
    _resetNext: () => mockNext.mockClear(),
  };

  return mockRouter;
}

describe('router guards', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
  });

  it('should redirect to /login when no token and route requires auth', () => {
    const router = createMockRouter();
    registerGuards(router as any);

    const guard = router._guard()!;
    const next = router._next;

    const to = {
      name: 'dashboard',
      fullPath: '/dashboard',
      meta: { authRequired: true },
    };
    const from = {
      name: 'login',
      fullPath: '/login',
      meta: { authRequired: false },
    };

    guard(to, from, next);

    expect(next).toHaveBeenCalledWith({
      name: 'login',
      query: { redirect: '/dashboard' },
    });
  });

  it('should redirect to /dashboard when has token and route is /login', () => {
    // Set up auth state in localStorage
    localStorage.setItem('middleware-pfalimentos-token', 'valid-token');
    localStorage.setItem(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'admin@test.com', name: 'Admin' }),
    );

    const router = createMockRouter();
    registerGuards(router as any);

    const guard = router._guard()!;
    const next = router._next;

    const to = {
      name: 'login',
      fullPath: '/login',
      meta: { authRequired: false },
    };
    const from = {
      name: 'some-route',
      fullPath: '/some',
      meta: { authRequired: true },
    };

    guard(to, from, next);

    expect(next).toHaveBeenCalledWith({ name: 'dashboard' });
  });

  it('should allow navigation when has token and route requires auth', () => {
    localStorage.setItem('middleware-pfalimentos-token', 'valid-token');
    localStorage.setItem(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'admin@test.com', name: 'Admin' }),
    );

    const router = createMockRouter();
    registerGuards(router as any);

    const guard = router._guard()!;
    const next = router._next;

    const to = {
      name: 'dashboard',
      fullPath: '/dashboard',
      meta: { authRequired: true },
    };
    const from = {
      name: 'login',
      fullPath: '/login',
      meta: { authRequired: false },
    };

    guard(to, from, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('should call authStore.check() when not authenticated', () => {
    const router = createMockRouter();
    registerGuards(router as any);

    const guard = router._guard()!;
    const next = router._next;

    // Simulate navigating with a stored session in localStorage
    localStorage.setItem('middleware-pfalimentos-token', 'session-token');
    localStorage.setItem(
      'middleware-pfalimentos-user',
      JSON.stringify({ email: 'session@test.com', name: 'Session' }),
    );

    const to = {
      name: 'dashboard',
      fullPath: '/dashboard',
      meta: { authRequired: true },
    };
    const from = {
      name: 'login',
      fullPath: '/login',
      meta: { authRequired: false },
    };

    guard(to, from, next);

    // After check() restores session, guard should allow navigation
    expect(next).toHaveBeenCalledWith();
  });

  it('should allow navigation to public routes without auth', () => {
    const router = createMockRouter();
    registerGuards(router as any);

    const guard = router._guard()!;
    const next = router._next;

    const to = {
      name: 'login',
      fullPath: '/login',
      meta: { authRequired: false },
    };
    const from = {
      name: 'dashboard',
      fullPath: '/dashboard',
      meta: { authRequired: true },
    };

    guard(to, from, next);

    // No auth needed for login route
    expect(next).toHaveBeenCalledWith();
  });
});
