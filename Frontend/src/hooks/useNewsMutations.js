import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as newsApi from '../api/news.api.js';
import * as authApi from '../api/auth.api.js';
import { useAuth } from './useAuth.js';

export const useCreateNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: newsApi.createNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
};

export const useUpdateNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: newsApi.updateNews,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
      queryClient.invalidateQueries({ queryKey: ['article', data._id] });
      queryClient.invalidateQueries({ queryKey: ['article', data.slug] });
    },
  });
};

export const useDeleteNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: newsApi.deleteNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
};

export const useLogin = () => {
  const { login } = useAuth();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      if (data.token && data.user) {
        login(data.user, data.token);
      }
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: authApi.signup,
  });
};
