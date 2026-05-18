import request from 'supertest';
import app from '../app';
import db from '../db/queries';
import { jest } from '@jest/globals';

jest.mock('../db/queries');

describe('Leads Controller', () => {
  it('should tag a lead', async () => {
    db.tagLead.mockResolvedValue(true);
    const res = await request(app)
      .post('/api/v1/leads/tag')
      .send({ lead_id: '123e4567-e89b-12d3-a456-426614174000', tag: 'Hot' })
      .set('Cookie', 'token=YOUR_JWT_TOKEN');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true, message: 'Lead tagged successfully!' });
  });

  it('should return error for invalid lead ID', async () => {
    db.tagLead.mockResolvedValue(false);
    const res = await request(app)
      .post('/api/v1/leads/tag')
      .send({ lead_id: 'invalid-id', tag: 'Hot' })
      .set('Cookie', 'token=YOUR_JWT_TOKEN');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ success: false, message: 'Invalid lead ID' });
  });

  it('should return error for invalid tag', async () => {
    const res = await request(app)
      .post('/api/v1/leads/tag')
      .send({ lead_id: '123e4567-e89b-12d3-a456-426614174000', tag: 'InvalidTag' })
      .set('Cookie', 'token=YOUR_JWT_TOKEN');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ success: false, message: 'Invalid tag value' });
  });
});