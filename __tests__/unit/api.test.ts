import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  test('GET /crms should return list of CRMs', async () => {
    const response = await request(app).get('/crms');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(10);
  });

  test('POST /users/register should register a new user', async () => {
    const response = await request(app)
      .post('/users/register')
      .send({ username: 'testuser', password: 'password123', email: 'test@example.com' });
    expect(response.status).toBe(201);
  });
});