import { useQuery } from '@tanstack/react-query';
import * as newsApi from '../api/news.api.js';

export const useNews = (params = {}) => {
  return useQuery({
    queryKey: ['news', params],
    queryFn: () => newsApi.getNews(params),
    keepPreviousData: true,
  });
};

export const useNewsByCategory = (category) => {
  return useQuery({
    queryKey: ['news', 'category', category],
    queryFn: () => newsApi.getNewsByCategory(category),
    enabled: !!category,
  });
};

export const useArticle = (id) => {
  return useQuery({
    queryKey: ['article', id],
    queryFn: () => newsApi.getArticleById(id),
    enabled: !!id,
  });
};

export const useSearchNews = (search) => {
  return useQuery({
    queryKey: ['news', 'search', search],
    queryFn: () => newsApi.getNews({ search }),
    enabled: search !== undefined,
  });
};

export const useAllNews = () => {
  return useQuery({
    queryKey: ['news', 'all'],
    queryFn: () => newsApi.getAllNews(),
  });
};

export const useTodayNews = () => {
  return useQuery({
    queryKey: ['news', 'today'],
    queryFn: () => newsApi.getTodayNews(),
  });
};

export const useDashboardAnalytics = () => {
  return useQuery({
    queryKey: ['news', 'analytics'],
    queryFn: () => newsApi.getDashboardAnalytics(),
  });
};
