import request from 'supertest';
import app from '../app';

describe('Bulk Import Leads', () => {
  it('should return 200 and success message for valid import', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .set('Cookie', 'token=validToken')
      .attach('file', 'path/to/valid-leads.csv');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Leads imported successfully.');
  });

  it('should return 400 for invalid file format', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .set('Cookie', 'token=validToken')
      .attach('file', 'path/to/invalid-leads.txt');
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid file format. Please upload an Excel or CSV file.');
  });

  it('should return 500 for server error', async () => {
    const response = await request(app)
      .post('/api/v1/leads/bulk_import')
      .set('Cookie', 'token=validToken')
      .attach('file', 'path/to/valid-leads-with-server-error.csv');
    expect(response.status).toBe(500);
    expect(response.body.error).toBe('An error occurred during import. Please try again later.');
  });
});