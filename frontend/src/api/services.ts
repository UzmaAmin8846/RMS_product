import { api } from './client';
import type {
  ApiSuccess,
  AuthResponse,
  User,
} from '@/types';

/* ───────────────────────────── Auth ───────────────────────────── */
export const authApi = {
  login: (email: string, password: string) =>
    api.post<ApiSuccess<AuthResponse>>('/auth/login', { email, password }).then((r) => r.data.data),
  register: (name: string, email: string, password: string) =>
    api
      .post<ApiSuccess<AuthResponse>>('/auth/register', { name, email, password })
      .then((r) => r.data.data),
  me: () => api.get<ApiSuccess<{ user: User }>>('/auth/me').then((r) => r.data.data.user),
};

/* ──────────────────────────── Contacts ─────────────────────────── */
export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  type: string;
}

export const contactApi = {
  submit: (payload: ContactPayload) =>
    api.post<ApiSuccess<{ id: string; message: string }>>('/contacts', payload).then((r) => r.data.data),
};
