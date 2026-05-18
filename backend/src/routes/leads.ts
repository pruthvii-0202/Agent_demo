import { Router } from 'express';
import { tagLead } from '../controllers/leadsController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.post('/tag', authenticate, authorize(['Sales Agent']), rateLimit, tagLead);

export default router;