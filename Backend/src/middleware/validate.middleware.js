import { ApiError } from '../utils/ApiError.js';

const validateSignup = (req, res, next) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    throw new ApiError(400, 'Username, email and password are required');
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }
  next();
};

export { validateSignup, validateLogin };
export default validateSignup;
