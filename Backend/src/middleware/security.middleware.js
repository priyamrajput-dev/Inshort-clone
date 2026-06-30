import rateLimit from 'express-rate-limit';
import { ApiError } from '../utils/ApiError.js';

// Setup general rate limiter (100 requests per 15 minutes)
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new ApiError(429, 'Too many requests from this IP, please try again after 15 minutes'));
  },
});

// Setup auth rate limiter (5 login/signup requests per 15 minutes)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new ApiError(429, 'Too many auth requests from this IP, please try again after 15 minutes'));
  },
});

// Zod input validation middleware
export const validateInput = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    const errorDetails = error.errors?.map((err) => `${err.path.join('.')}: ${err.message}`) || [];
    next(new ApiError(400, `Validation Failed: ${errorDetails.join(', ')}`, errorDetails));
  }
};
