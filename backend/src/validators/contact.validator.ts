import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

export const createContactSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name is required').max(120),
    email: z.string().email('A valid email is required'),
    phone: z.string().max(40).optional().or(z.literal('')),
    company: z.string().max(160).optional().or(z.literal('')),
    subject: z.string().min(3, 'Subject is required').max(200),
    message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
    type: z.enum(['general', 'demo', 'sales', 'support']).default('general'),
  }),
});

export const listContactsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    status: z.enum(['new', 'read', 'archived']).optional(),
    type: z.enum(['general', 'demo', 'sales', 'support']).optional(),
    search: z.string().trim().optional(),
  }),
});

export const updateContactSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({
    status: z.enum(['new', 'read', 'archived']),
  }),
});

export const contactIdSchema = z.object({
  params: z.object({ id: objectId }),
});
