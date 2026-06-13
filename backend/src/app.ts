import path from 'path';
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { env } from './config/env';
import routes from './routes';
import { notFound, errorHandler } from './middleware/error';
import { apiLimiter } from './middleware/rateLimit';

export const createApp = (): Application => {
  const app = express();

  // Render/Vercel sit behind a proxy — needed for correct req.ip & rate limiting.
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow serving uploads to the frontend
    }),
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow non-browser clients (curl, server-to-server) with no origin.
        if (!origin || env.clientUrls.includes(origin)) return callback(null, true);
        return callback(new Error(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true,
    }),
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(compression());
  if (!env.isProd) app.use(morgan('dev'));

  // Static serving of uploaded files.
  app.use(
    '/uploads',
    express.static(path.resolve(process.cwd(), env.uploadDir), {
      maxAge: '7d',
      index: false,
    }),
  );

  app.get('/', (_req: Request, res: Response) => {
    res.json({ success: true, data: { name: 'RMS API', docs: '/api/health' } });
  });

  app.use('/api', apiLimiter, routes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};
