import { ApiError } from '../utils/ApiError.js';

const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500);
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, err?.errors || [], err.stack);
  }

  // Handle specific MongoDB errors
  if (err.code === 11000) {
    const message = `Duplicate field value entered: ${Object.keys(err.keyValue || {}).join(', ')}`;
    error = new ApiError(400, message);
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Unauthorized: Invalid token');
  }
  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Unauthorized: Token expired');
  }

  const response = {
    success: false,
    Status: "Failed",
    message: error.message,
    ...(process.env.NODE_ENV === 'development' ? { stack: error.stack } : {})
  };

  res.status(error.statusCode || 500).json(response);
};

export { errorHandler };
export default errorHandler;
