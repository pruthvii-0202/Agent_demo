import request from 'supertest';
import app from '../app';
import db from '../db';

describe('POST /api/v1/leads', () => {
  beforeAll(async () => {
    await db.query('INSERT INTO agents (id, tenant_id) VALUES (gen_random_uuid(), gen_random_uuid())');
  });

  afterAll(async () => {
    await db.query('DELETE FROM leads');
    await db.query('DELETE FROM agents');
    await db.end();
  });

  it('should add a lead successfully', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .send({
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@example.com',
        phone_number: '1234567890'
      });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  it('should return 400 for missing required fields', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .send({
        first_name: 'John'
      });
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  it('should return 400 for invalid email format', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .send({
        first_name: 'John',
        last_name: 'Doe',
        email: 'not-an-email',
        phone_number: '1234567890'
      });
    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});