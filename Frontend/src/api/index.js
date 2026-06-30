import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject JWT token in every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardized error extraction
    const message = error.response?.data?.message || 'Something went wrong';
    
    // Log out user if token has expired or is invalid
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // optional: redirect to login if on protected page
    }
    
    return Promise.reject(new Error(message));
  }
);

export default api;
export { api };
