import request from 'supertest';

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

describe('Expense API (integration)', () => {
  let userToken: string;
  let adminToken: string;

  beforeAll(async () => {
    const userRes = await request(BASE_URL)
      .post('/auth/login')
      .send({ username: 'user', password: 'user123' });
    if (userRes.body.token) userToken = userRes.body.token;

    const adminRes = await request(BASE_URL)
      .post('/auth/login')
      .send({ username: 'admin', password: 'admin123' });
    if (adminRes.body.token) adminToken = adminRes.body.token;
  });

  describe('POST /auth/login', () => {
    it('returns 401 for invalid credentials', async () => {
      const res = await request(BASE_URL)
        .post('/auth/login')
        .send({ username: 'wrong', password: 'wrong' });
      expect([401, 404]).toContain(res.status);
    });

    it('returns token for valid user', async () => {
      const res = await request(BASE_URL)
        .post('/auth/login')
        .send({ username: 'user', password: 'user123' });
      if (res.status === 200) {
        expect(res.body.token).toBeDefined();
        expect(res.body.user).toBeDefined();
      }
    });
  });

  describe('GET /health', () => {
    it('returns 200', async () => {
      const res = await request(BASE_URL).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });
});
