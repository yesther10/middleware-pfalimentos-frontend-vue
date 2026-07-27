/**
 * Tipos relacionados con autenticación.
 */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface User {
  email: string;
  name: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
}
