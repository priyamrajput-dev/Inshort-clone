import { Router } from 'express';
import { getDashboardAnalytics } from '../controllers/analytics.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/analytics', verifyJWT, getDashboardAnalytics);

export default router;
export { router as analyticsRouter };
