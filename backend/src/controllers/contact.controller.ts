import { Request, Response } from 'express';
import { Contact } from '../models/Contact';
import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { emailService } from '../services/email.service';

/** POST /api/contacts — public submission. */
export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.body;
  const contact = await Contact.create({ ...payload, ipAddress: req.ip });

  // Notifications are best-effort and must not block the response.
  Promise.allSettled([
    emailService.sendContactNotification(payload),
    emailService.sendContactAck({ name: payload.name, email: payload.email }),
  ]).catch(() => undefined);

  return sendSuccess(
    res,
    { id: contact.id, message: 'Thank you — your message has been received.' },
    201,
  );
});
