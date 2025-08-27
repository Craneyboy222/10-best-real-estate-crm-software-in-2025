import request from 'supertest';
import app from '../app';
import { testUserData } from '../test-utils/tests';

describe('Authentication Integration', () => {
  test('should register and authenticate user', async () => {
    await request(app)
      .post('/users/register')
      .send(testUserData.newUser);

    const response = await request(app)
      .post('/users/login')
      .send({ username: testUserData.newUser.username, password: testUserData.newUser.password });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});