import { Router } from 'express';
import { coldLeadRedistribution } from '../controllers/coldLeadRedistributionController';
import { authenticate } from '../middleware/auth';
import { authorizeAdmin } from '../middleware/rbac';
import rateLimit from 'express-rate-limit';

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60
});

router.post('/api/v1/leads/cold_lead_redistribution', limiter, authenticate, authorizeAdmin, coldLeadRedistribution);

export default router;