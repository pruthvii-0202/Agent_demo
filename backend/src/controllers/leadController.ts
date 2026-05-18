import { Request, Response } from 'express';
import { db } from '../db';
import { logError } from '../utils/logger';

export const autoAssignLead = async (req: Request, res: Response) => {
  try {
    const { tenant_id } = req.user;
    const agents = await db.query(`SELECT id FROM agents WHERE tenant_id = $1 AND (SELECT COUNT(*) FROM auto_lead_assignment WHERE agent_id = agents.id) < 10`, [tenant_id]);
    if (agents.rowCount === 0) {
      return res.status(400).json({ error: "Invalid lead assignment request." });
    }

    const leads = await db.query(`SELECT id FROM leads WHERE tenant_id = $1 AND status = 'new' LIMIT 1`, [tenant_id]);
    if (leads.rowCount === 0) {
      return res.status(400).json({ error: "No new leads available." });
    }

    const nextAgent = agents.rows[(Math.floor(Math.random() * agents.rowCount))].id;
    await db.query(`INSERT INTO auto_lead_assignment (lead_id, agent_id) VALUES ($1, $2)`, [leads.rows[0].id, nextAgent]);

    return res.status(200).json({ message: "Lead automatically assigned." });
  } catch (error) {
    logError("Lead assignment failed", { error: error.message, timestamp: new Date().toISOString() });
    return res.status(500).json({ error: "Internal server error." });
  }
};