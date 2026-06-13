import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized, typed access to environment variables.
 * Fail fast on missing critical values in production.
 */
const required = (key: string, fallback?: string): string => {
  const value = process.env[key] ?? fallback;
  if (value === undefined || value === '') {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    return '';
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: parseInt(process.env.PORT ?? '5000', 10),

  clientUrls: (process.env.CLIENT_URL ?? 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),

  mongoUri: required('MONGODB_URI', 'mongodb://127.0.0.1:27017/rms'),

  jwtSecret: required('JWT_SECRET', 'dev-insecure-secret-change-me'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',

  seedAdmin: {
    name: process.env.SEED_ADMIN_NAME ?? 'RMS Administrator',
    email: process.env.SEED_ADMIN_EMAIL ?? 'admin@rms.local',
    password: process.env.SEED_ADMIN_PASSWORD ?? 'Admin@12345',
  },

  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  maxUploadMb: parseInt(process.env.MAX_UPLOAD_MB ?? '10', 10),
  publicUrl: (process.env.PUBLIC_URL ?? 'http://localhost:5000').replace(/\/$/, ''),

  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: parseInt(process.env.SMTP_PORT ?? '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
    from: process.env.MAIL_FROM ?? 'RMS Platform <no-reply@rms.local>',
    contactNotifyEmail: process.env.CONTACT_NOTIFY_EMAIL ?? 'sales@rms.local',
  },
};

export type Env = typeof env;
