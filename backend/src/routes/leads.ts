import { Router } from 'express';
import { bulkImportLeads } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/bulk_import', authenticate, rateLimit, bulkImportLeads);

export default router;