const request = require('supertest');
const app = require('../index');
const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

jest.mock('../utils/prisma', () => ({
  user: {
    findFirst: jest.fn(),
    findUnique: jest.fn(),
  },
  $transaction: jest.fn(),
}));

describe('Authentication API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = 'test_secret';
  });

  describe('POST /api/auth/register', () => {
    const validData = {
      name: 'Test User',
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    };

    it('should register successfully', async () => {
      prisma.user.findFirst.mockResolvedValue(null);
      prisma.$transaction.mockImplementation(async (callback) => {
        return {
          id: '1',
          name: validData.name,
          username: validData.username,
          email: validData.email,
          role: 'USER',
          virtualCreditBalance: 1000,
        };
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send(validData);

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body).not.toHaveProperty('passwordHash');
      expect(res.headers['set-cookie']).toBeDefined();
    });

    it('should return error for duplicate email', async () => {
      prisma.user.findFirst.mockResolvedValue({ email: validData.email });

      const res = await request(app)
        .post('/api/auth/register')
        .send(validData);

      expect(res.statusCode).toEqual(409);
      expect(res.body.error).toBe('Email is already taken');
    });

    it('should return error for duplicate username', async () => {
      prisma.user.findFirst.mockResolvedValue({ username: validData.username });

      const res = await request(app)
        .post('/api/auth/register')
        .send(validData);

      expect(res.statusCode).toEqual(409);
      expect(res.body.error).toBe('Username is already taken');
    });
    
    it('should return error for weak password', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ ...validData, password: 'weak' });
      
      expect(res.statusCode).toEqual(400);
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login successfully', async () => {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('password123', salt);

      prisma.user.findFirst.mockResolvedValue({
        id: '1',
        name: 'Test User',
        username: 'testuser',
        email: 'test@example.com',
        passwordHash,
        role: 'USER',
        virtualCreditBalance: 1000,
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ identifier: 'test@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(200);
      expect(res.body).not.toHaveProperty('passwordHash');
      expect(res.headers['set-cookie']).toBeDefined();
    });

    it('should fail with incorrect password', async () => {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('password123', salt);

      prisma.user.findFirst.mockResolvedValue({
        id: '1',
        passwordHash,
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ identifier: 'test@example.com', password: 'wrongpassword' });

      expect(res.statusCode).toEqual(401);
      expect(res.body.error).toBe('Invalid credentials');
    });
    
    it('should fail with unknown account', async () => {
      prisma.user.findFirst.mockResolvedValue(null);

      const res = await request(app)
        .post('/api/auth/login')
        .send({ identifier: 'unknown@example.com', password: 'wrongpassword' });

      expect(res.statusCode).toEqual(401);
      expect(res.body.error).toBe('Invalid credentials');
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return user for valid token', async () => {
      const token = jwt.sign({ userId: '1' }, 'test_secret');
      prisma.user.findUnique.mockResolvedValue({
        id: '1',
        name: 'Test',
        role: 'USER',
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Cookie', [`jwt=${token}`]);

      expect(res.statusCode).toEqual(200);
      expect(res.body.id).toBe('1');
    });

    it('should return 401 for missing token', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.statusCode).toEqual(401);
    });

    it('should return 401 for invalid token', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Cookie', [`jwt=invalid_token`]);
      expect(res.statusCode).toEqual(401);
    });
  });
});
