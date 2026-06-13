// Shared domain types mirroring the backend models & API envelopes.

export type Role = 'admin' | 'user';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiErrorShape {
  success: false;
  error: {
    message: string;
    details?: { field: string; message: string }[];
    stack?: string;
  };
}

export interface AuthResponse {
  token: string;
  user: User;
}
