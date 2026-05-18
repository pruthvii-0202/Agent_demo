import { Router } from 'express';
import { addLead } from '../controllers/leads';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/leads', authenticate, rateLimit, addLead);

export default router;