import { v4 as uuid } from 'uuid';
import { client } from '../db';

export const createMockUser = async (role: string) => {
  const tenantId = uuid();
  const userId = uuid();
  await client.query('INSERT INTO users (id, tenant_id, role) VALUES ($1, $2, $3)', [userId, tenantId, role]);
  return { id: userId, tenant_id: tenantId };
};