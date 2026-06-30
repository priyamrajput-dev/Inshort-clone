import api from './index.js';

export const getNews = async ({ page = 1, limit = 5, search = '', sort = 'latest', category = '' } = {}) => {
  const response = await api.get(`/news`, {
    params: { page, limit, search, sort, category },
  });
  return response.data;
};

export const getNewsByCategory = async (category) => {
  const response = await api.get(`/news/${category}`);
  return response.data;
};

export const getArticleById = async (idOrSlug) => {
  const response = await api.get(`/getnews/${idOrSlug}`);
  return response.data;
};

export const createNews = async (newsData) => {
  const response = await api.post('/addnews', newsData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateNews = async ({ id, formData }) => {
  const response = await api.put(`/editnews/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteNews = async (id) => {
  const response = await api.delete(`/deletenews/${id}`);
  return response.data;
};

export const getAllNews = async () => {
  const response = await api.get('/getnews');
  return response.data;
};

export const getTodayNews = async () => {
  const response = await api.get('/getnews/today');
  return response.data;
};

export const getDashboardAnalytics = async () => {
  const response = await api.get('/analytics');
  return response.data;
};
