import api from './index.js';

export const login = async ({ email, password }) => {
  const response = await api.post('/login', { email, password });
  return response.data;
};

export const signup = async ({ username, email, password }) => {
  const response = await api.post('/signup', { username, email, password });
  return response.data;
};
