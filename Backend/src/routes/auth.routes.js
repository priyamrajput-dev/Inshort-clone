import { Router } from 'express';
import { signupUser, loginUser } from '../controllers/auth.controller.js';
import { validateSignup, validateLogin } from '../middleware/validate.middleware.js';
import { authLimiter } from '../middleware/security.middleware.js';

const router = Router();

router.post('/signup', authLimiter, validateSignup, signupUser);
router.post('/login', authLimiter, validateLogin, loginUser);

export default router;
export { router as authRouter };
