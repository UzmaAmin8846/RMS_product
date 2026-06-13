import { Router } from 'express';
import authRoutes from './auth.routes';
import contactRoutes from './contact.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', service: 'rms-api', time: new Date().toISOString() } });
});

router.use('/auth', authRoutes);
router.use('/contacts', contactRoutes);

export default router;
