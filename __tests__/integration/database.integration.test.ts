import request from 'supertest';
import app from '../src/app';

describe('API Integration Tests', () => {
  test('GET /crms should return a list of CRMs', async () => {
    const response = await request(app).get('/crms');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(10);
  });

  test('POST /users/register should register a new user', async () => {
    const response = await request(app).post('/users/register').send({
      username: 'newuser',
      password: 'password',
      email: 'newuser@example.com'
    });
    expect(response.status).toBe(201);
    expect(response.body.username).toBe('newuser');
  });

  test('POST /users/login should authenticate a user', async () => {
    const response = await request(app).post('/users/login').send({
      username: 'newuser',
      password: 'password'
    });
    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  test('POST /reviews should add a new review', async () => {
    const response = await request(app).post('/reviews').send({
      user_id: 1,
      crm_id: 1,
      rating: 4,
      review: 'Good CRM!'
    });
    expect(response.status).toBe(201);
    expect(response.body.review).toBe('Good CRM!');
  });

  test('GET /favorites should return user favorites', async () => {
    const response = await request(app).get('/favorites').set('Authorization', 'Bearer token');
    expect(response.status).toBe(200);
    expect(response.body).not.toHaveLength(0);
  });
});