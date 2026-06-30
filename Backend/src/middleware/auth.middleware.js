import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/user.model.js';

const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Unauthorized: Token is missing');
    }

    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkeyshouldbehere');

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      throw new ApiError(401, 'Unauthorized: Invalid token or user does not exist');
    }

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(401, error.message || 'Unauthorized: Invalid token');
  }
});

export { verifyJWT };
export default verifyJWT;
