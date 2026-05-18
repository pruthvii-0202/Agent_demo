import request from 'supertest';
import app from '../app';
import { client } from '../db';
import jwt from 'jsonwebtoken';
import { createMockUser } from './testUtils';

afterEach(async () => {
  await client.query('ROLLBACK');
});

test('should redistribute leads successfully', async () => {
  const adminUser = createMockUser('admin');
  const token = jwt.sign({ tenant_id: adminUser.tenant_id, id: adminUser.id }, 'your_jwt_secret');
  const response = await request(app)
    .post('/api/v1/leads/cold_lead_redistribution')
    .set('Cookie', `token=${token}`);
  expect(response.status).toBe(200);
  expect(response.body.message).toBe('Cold leads have been successfully redistributed.');
});

test('should return no leads to redistribute', async () => {
  const adminUser = createMockUser('admin');
  const token = jwt.sign({ tenant_id: adminUser.tenant_id, id: adminUser.id }, 'your_jwt_secret');
  const response = await request(app)
    .post('/api/v1/leads/cold_lead_redistribution')
    .set('Cookie', `token=${token}`);
  expect(response.status).toBe(200);
  expect(response.body.message).toBe('No leads to redistribute.');
});

test('should return access denied for non-admin', async () => {
  const salesAgentUser = createMockUser('sales');
  const token = jwt.sign({ tenant_id: salesAgentUser.tenant_id, id: salesAgentUser.id }, 'your_jwt_secret');
  const response = await request(app)
    .post('/api/v1/leads/cold_lead_redistribution')
    .set('Cookie', `token=${token}`);
  expect(response.status).toBe(403);
  expect(response.body.message).toBe('Access denied');
});