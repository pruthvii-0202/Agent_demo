import { Request, Response } from 'express';
import { client } from '../db';
import { logError } from '../utils/logger';

export const coldLeadRedistribution = async (req: Request, res: Response) => {
  const tenantId = req.user.tenant_id;
  try {
    const { rows: inactiveLeads } = await client.query(`SELECT id from leads WHERE status = 'inactive' AND updated_at < NOW() - INTERVAL '7 days' AND tenant_id = $1 LIMIT 50`, [tenantId]);

    if (inactiveLeads.length === 0) {
      return res.status(200).json({ message: 'No leads to redistribute.' });
    }

    // Redistribute logic here
    const { rows: agents } = await client.query(`SELECT id from agents WHERE tenant_id = $1 AND (SELECT COUNT(*) FROM leads WHERE agent_id = agents.id AND status != 'inactive') < 10`, [tenantId]);

    if (agents.length === 0) {
      return res.status(500).json({ message: 'No agents available for redistribution.' });
    }

    await client.query('BEGIN');

    for (const lead of inactiveLeads) {
      const agent = agents[Math.floor(Math.random() * agents.length)];
      await client.query(`UPDATE leads SET agent_id = $1, status = 'assigned' WHERE id = $2`, [agent.id, lead.id]);
    }

    await client.query('COMMIT');
    return res.status(200).json({ message: 'Cold leads have been successfully redistributed.' });
  } catch (error) {
    await client.query('ROLLBACK');
    logError('Lead redistribution encountered an error.', { error, userId: req.user.id, tenantId });
    return res.status(500).json({ message: 'Lead redistribution encountered an error.' });
  }
};