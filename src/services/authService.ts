import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { config } from '../config';
import { UserRole } from '../types';
import type { JwtPayload } from '../types';

export async function login(
  username: string,
  password: string
): Promise<{ token: string; user: { id: string; username: string; role: UserRole } } | null> {
  const user = await User.findOne({ username }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return null;
  }

  const payload: JwtPayload = {
    userId: user._id.toString(),
    username: user.username,
    role: user.role,
  };

  const token = jwt.sign(
    payload,
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn } as jwt.SignOptions
  );

  return {
    token,
    user: {
      id: user._id.toString(),
      username: user.username,
      role: user.role,
    },
  };
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
    return decoded;
  } catch {
    return null;
  }
}
