import User from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import jwt from 'jsonwebtoken';

const signupUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(200).json({
      success: false,
      Status: "Failed",
      message: "Already a user"
    });
  }

  const user = await User.create({ username, email, password });
  if (!user) {
    throw new ApiError(500, "Failed to create an account");
  }

  return res.status(200).json({
    success: true,
    Status: "Success",
    message: "Account Created"
  });
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({
      success: false,
      Status: "Failed",
      message: "User not found"
    });
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      Status: "Failed",
      message: "Incorrect password"
    });
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET || 'supersecretkeyshouldbehere',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  return res.status(200).json({
    success: true,
    Status: "Success",
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
});

export { signupUser, loginUser };
export default signupUser;
