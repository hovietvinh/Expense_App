import { Router } from 'express';
import { body } from 'express-validator';
import { loginHandler } from '../controllers/authController';

const router = Router();

router.post(
  '/login',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  loginHandler
);

export default router;
