import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, requireRole } from '../middlewares/auth';
import { UserRole } from '../types';
import {
  createExpense,
  getMyExpenses,
  getAllExpenses,
  deleteExpense,
  approveExpense,
  rejectExpense,
} from '../controllers/expenseController';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  requireRole(UserRole.USER, UserRole.ADMIN),
  [
    body('itemName').trim().notEmpty().withMessage('Item name is required'),
    body('amount')
      .isFloat({ min: 0 })
      .withMessage('Amount must be a positive number'),
    body('reason').trim().notEmpty().withMessage('Reason is required'),
  ],
  createExpense
);

router.get('/my', requireRole(UserRole.USER, UserRole.ADMIN), getMyExpenses);

router.get('/all', requireRole(UserRole.ADMIN), getAllExpenses);

router.delete('/:id', requireRole(UserRole.USER, UserRole.ADMIN), deleteExpense);

router.patch(
  '/:id/approve',
  requireRole(UserRole.ADMIN),
  approveExpense
);

router.patch(
  '/:id/reject',
  requireRole(UserRole.ADMIN),
  rejectExpense
);

export default router;
