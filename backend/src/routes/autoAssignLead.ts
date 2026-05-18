import { Router } from 'express';
import { autoAssignLead } from '../controllers/leadController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/', authenticate, rateLimit, autoAssignLead);

export default router;