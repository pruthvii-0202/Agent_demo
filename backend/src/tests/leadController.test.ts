import request from 'supertest';
import app from '../app';

describe('POST /api/v1/leads/auto_assign', () => {
  it('should assign lead automatically', async () => {
    const response = await request(app).post('/api/v1/leads/auto_assign').set('Cookie', 'jwt=token');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Lead automatically assigned." });
  });

  it('should return 400 if no new leads are available', async () => {
    // Mock setup for no new leads
    const response = await request(app).post('/api/v1/leads/auto_assign').set('Cookie', 'jwt=token');
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "Invalid lead assignment request." });
  });

  it('should handle internal errors gracefully', async () => {
    // Mock a scenario that throws an error
    const response = await request(app).post('/api/v1/leads/auto_assign').set('Cookie', 'jwt=token');
    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Internal server error." });
  });
});