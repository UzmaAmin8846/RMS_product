import axios, { AxiosError, AxiosInstance } from 'axios';
import type { ApiErrorShape } from '@/types';

const TOKEN_KEY = 'rms_token';

export const tokenStore = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY),
  set: (token: string): void => localStorage.setItem(TOKEN_KEY, token),
  clear: (): void => localStorage.removeItem(TOKEN_KEY),
};

// Base URL: explicit env in production, or the dev proxy ("/api") locally.
const baseURL = import.meta.env.VITE_API_URL || '/api';

export const api: AxiosInstance = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
});

// Attach JWT to every request when present.
api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On 401, clear the stale token so the app can redirect to login.
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorShape>) => {
    if (error.response?.status === 401) {
      tokenStore.clear();
    }
    return Promise.reject(error);
  },
);

/** Normalize any Axios/network error into a user-facing message. */
export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorShape | undefined;
    if (data?.error?.details?.length) {
      return data.error.details.map((d) => d.message).join(' ');
    }
    return data?.error?.message ?? error.message ?? 'Something went wrong';
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong';
};

/** Field-level validation errors keyed by field name, when present. */
export const getFieldErrors = (error: unknown): Record<string, string> => {
  if (axios.isAxiosError(error)) {
    const details = (error.response?.data as ApiErrorShape | undefined)?.error?.details;
    if (details) {
      return details.reduce<Record<string, string>>((acc, d) => {
        acc[d.field] = d.message;
        return acc;
      }, {});
    }
  }
  return {};
};
