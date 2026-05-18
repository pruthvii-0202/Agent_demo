import { Request, Response } from 'express';
import { z } from 'zod';
import { addLeadToDb } from '../services/leads';
import Logger from '../utils/logger';

const LeadSchema = z.object({
  first_name: z.string().min(1, { message: 'First name is required.' }),
  last_name: z.string().min(1, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Invalid email format.' }),
  phone_number: z.string().min(1, { message: 'Phone number is required.' })
});

export const addLead = async (req: Request, res: Response) => {
  try {
    const parsed = LeadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid input', details: parsed.error.errors });
    }

    const { tenant_id, agent_id } = req;
    const leadData = { ...parsed.data, tenant_id, agent_id };
    const lead = await addLeadToDb(leadData);

    res.status(201).json(lead);
  } catch (error) {
    Logger.error({ message: 'Server error', error, timestamp: new Date(), ip: req.ip });
    res.status(500).json({ error: 'Server error, please retry' });
  }
};