import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { login } from '../services/authService';

export async function loginHandler(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  const { username, password } = req.body;
  const result = await login(username, password);

  if (!result) {
    res.status(401).json({ error: 'Invalid username or password' });
    return;
  }

  res.json(result);
}
