import request from 'supertest';
import app from '../app';
import { testUserData } from '../test-utils/tests';

describe('User Integration', () => {
  test('should retrieve user data after login', async () => {
    const loginResponse = await request(app)
      .post('/users/login')
      .send({ username: testUserData.validUser.username, password: testUserData.validUser.password });

    const token = loginResponse.body.token;

    const response = await request(app)
      .get('/users/me')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username', testUserData.validUser.username);
  });
});