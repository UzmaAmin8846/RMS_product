import { createApp } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const start = async (): Promise<void> => {
  try {
    await connectDB();
    const app = createApp();
    const server = app.listen(env.port, () => {
      // eslint-disable-next-line no-console
      console.log(`🚀 RMS API listening on port ${env.port} (${env.nodeEnv})`);
    });

    const shutdown = (signal: string) => {
      // eslint-disable-next-line no-console
      console.log(`\n${signal} received — shutting down gracefully.`);
      server.close(() => process.exit(0));
    };
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

void start();
