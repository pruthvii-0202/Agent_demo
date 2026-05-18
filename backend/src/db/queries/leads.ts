import db from '../db';
import { QueryResult } from 'pg';

export const tagLead = async ({ leadId, leadTag, tenantId, agentId }) => {
  const query = 'UPDATE leads SET status = $1 WHERE id = $2 AND tenant_id = $3 AND agent_id = $4 RETURNING *';
  const values = [leadTag, leadId, tenantId, agentId];

  const result: QueryResult = await db.query(query, values);
  return result.rowCount > 0;
};