import { login, verifyToken } from '../src/services/authService';

jest.mock('../src/models/User', () => ({
  User: {
    findOne: jest.fn(),
  },
}));

jest.mock('../src/config', () => ({
  config: {
    jwt: {
      secret: 'test-secret',
      expiresIn: '1h',
    },
  },
}));

import { User } from '../src/models/User';

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('returns null when user not found', async () => {
      (User.findOne as jest.Mock).mockResolvedValue(null);
      const result = await login('unknown', 'password');
      expect(result).toBeNull();
    });

    it('returns null when password is wrong', async () => {
      const mockUser = {
        _id: '123',
        username: 'user',
        password: 'hashed',
        role: 'user',
        comparePassword: jest.fn().mockResolvedValue(false),
      };
      (User.findOne as jest.Mock).mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser),
      });
      const result = await login('user', 'wrongpass');
      expect(result).toBeNull();
    });

    it('returns token and user when credentials are valid', async () => {
      const mockUser = {
        _id: '123',
        username: 'user',
        password: 'hashed',
        role: 'user',
        comparePassword: jest.fn().mockResolvedValue(true),
      };
      (User.findOne as jest.Mock).mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser),
      });
      const result = await login('user', 'user123');
      expect(result).not.toBeNull();
      expect(result!.user.username).toBe('user');
      expect(result!.user.role).toBe('user');
      expect(result!.token).toBeDefined();
    });
  });

  describe('verifyToken', () => {
    it('returns null for invalid token', () => {
      const result = verifyToken('invalid-token');
      expect(result).toBeNull();
    });

    it('returns payload for valid token', () => {
      const jwt = require('jsonwebtoken');
      const payload = { userId: '1', username: 'admin', role: 'admin' };
      const token = jwt.sign(payload, 'test-secret', { expiresIn: '1h' });
      const result = verifyToken(token);
      expect(result).not.toBeNull();
      expect(result!.userId).toBe('1');
      expect(result!.username).toBe('admin');
      expect(result!.role).toBe('admin');
    });
  });
});
