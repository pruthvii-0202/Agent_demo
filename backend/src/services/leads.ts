import db from '../db';
import { AddLeadRequest } from '../types';

export const addLeadToDb = async (leadData: AddLeadRequest) => {
  const { first_name, last_name, email, phone_number, tenant_id, agent_id } = leadData;
  const result = await db.query(`
    INSERT INTO leads (tenant_id, agent_id, first_name, last_name, email, phone_number) 
    VALUES ($1, $2, $3, $4, $5, $6) 
    RETURNING id, tenant_id, agent_id, first_name, last_name, email, phone_number, created_at;
  `, [tenant_id, agent_id, first_name, last_name, email, phone_number]);
  return result.rows[0];
};