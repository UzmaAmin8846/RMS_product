import { Router } from 'express';
import { createContact } from '../controllers/contact.controller';
import { validate } from '../middleware/validate';
import { contactLimiter } from '../middleware/rateLimit';
import { createContactSchema } from '../validators/contact.validator';

const router = Router();

// Public submission
router.post('/', contactLimiter, validate(createContactSchema), createContact);

export default router;
