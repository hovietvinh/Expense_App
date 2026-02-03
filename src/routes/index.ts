import { Router } from 'express';
import authRoutes from './authRoutes';
import expenseRoutes from './expenseRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/expenses', expenseRoutes);

router.get('/', (_req, res) => {
  res.redirect('/api-docs');
});

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
