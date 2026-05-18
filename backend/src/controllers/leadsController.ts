import { Request, Response } from 'express';
import { z } from 'zod';
import db from '../db/queries';
import { sanitizeInput } from '../utils/sanitize';

const tagLeadSchema = z.object({
  lead_id: z.string().uuid().nonempty(),
  tag: z.enum(['Hot', 'Warm', 'Cold']),
});

export const tagLead = async (req: Request, res: Response) => {
  const { tenant_id, user_id } = req.user;
  const { lead_id, tag } = req.body;

  try {
    const validatedData = tagLeadSchema.parse({ lead_id, tag });
    const { lead_id: leadId, tag: leadTag } = validatedData;

    const result = await db.tagLead({ leadId, leadTag, tenantId: tenant_id, agentId: user_id });

    if (!result) {
      return res.status(400).json({ success: false, message: 'Invalid lead ID' });
    }
    return res.status(200).json({ success: true, message: 'Lead tagged successfully!' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    // Log unexpected errors
    console.error(error);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};