import mongoose from 'mongoose';
import { env } from './env';

let memoryServer: any;

/**
 * Connect to MongoDB. If the configured URI is unreachable in
 * development, automatically start an in-memory MongoDB instance
 * for a smoother local dev experience.
 */
export const connectDB = async (): Promise<typeof mongoose> => {
  mongoose.set('strictQuery', true);

  mongoose.connection.on('connected', () => {
    // eslint-disable-next-line no-console
    console.log('✓ MongoDB connected');
  });
  mongoose.connection.on('error', (err) => {
    // eslint-disable-next-line no-console
    console.error('✗ MongoDB connection error:', err.message);
  });
  mongoose.connection.on('disconnected', () => {
    // eslint-disable-next-line no-console
    console.warn('… MongoDB disconnected');
  });

  try {
    return await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
  } catch (err) {
    // If we're in production, rethrow the error.
    if (env.isProd) throw err;

    // Lazy-load mongodb-memory-server to avoid adding it to prod bundles.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { MongoMemoryServer } = require('mongodb-memory-server');
    // eslint-disable-next-line no-console
    console.warn('Local MongoDB unreachable; starting in-memory MongoDB for dev.');
    memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    // eslint-disable-next-line no-console
    console.log(`Using in-memory MongoDB at ${uri}`);
    return mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.disconnect();
  if (memoryServer) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    await memoryServer.stop();
    memoryServer = undefined;
  }
};
