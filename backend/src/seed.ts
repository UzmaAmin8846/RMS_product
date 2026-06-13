/**
 * Seed script — populates MongoDB with an admin user, a demo user,
 * and contact submissions.
 *
 * Usage:  npm run seed         (ts-node, local/dev)
 *         npm run seed:prod    (after `npm run build`)
 *
 * Safe to re-run: it clears the collections it manages first.
 */
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from './config/db';
import { env } from './config/env';
import { User } from './models/User';
import { Contact } from './models/Contact';

const CONTACTS = [
  {
    name: 'Ayesha Khan',
    email: 'ayesha.khan@citytransport.gov',
    company: 'City Transport Authority',
    phone: '+92-300-1234567',
    subject: 'Request for city-wide deployment demo',
    message:
      'We are evaluating intelligent traffic solutions for our metropolitan area and would like a live demonstration of RMS.',
    type: 'demo' as const,
    status: 'new' as const,
  },
  {
    name: 'Bilal Ahmed',
    email: 'bilal@infrasolutions.pk',
    company: 'Infra Solutions',
    subject: 'Partnership / reseller enquiry',
    message: 'Interested in becoming a regional distributor for RMS. Please share partnership details.',
    type: 'sales' as const,
    status: 'read' as const,
  },
  {
    name: 'Sara Malik',
    email: 'sara.malik@example.com',
    subject: 'Question about camera compatibility',
    message: 'Does RMS support existing RTSP IP cameras, or is proprietary hardware required?',
    type: 'support' as const,
    status: 'new' as const,
  },
];

const seed = async (): Promise<void> => {
  await connectDB();
  // eslint-disable-next-line no-console
  console.log('Seeding database…');

  await Promise.all([
    User.deleteMany({}),
    Contact.deleteMany({}),
  ]);

  const admin = await User.create({
    name: env.seedAdmin.name,
    email: env.seedAdmin.email,
    password: env.seedAdmin.password,
    role: 'admin',
  });

  const demoUser = await User.create({
    name: 'Demo User',
    email: 'user@rms.local',
    password: 'User@12345',
    role: 'user',
  });

  await Contact.create(CONTACTS);

  // eslint-disable-next-line no-console
  console.log(`
✓ Seed complete
  Admin:  ${admin.email}  /  ${env.seedAdmin.password}
  User:   ${demoUser.email}  /  User@12345
  Contacts:  ${CONTACTS.length}
`);

  await disconnectDB();
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error('Seed failed:', err);
  await disconnectDB();
  process.exit(1);
});
