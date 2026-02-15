import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/#login';
    }
    return Promise.reject(error);
  }
);

export const userAPI = {
  getAll: () => api.get('/api/users'),
  create: (userData) => api.post('/api/users', userData),
  authenticate: (credentials) => api.post('/api/users/authenticate', credentials),
};

export const courseAPI = {
  getAll: () => api.get('/api/courses'),
  create: (courseData) => api.post('/api/courses', courseData),
  getById: (courseId) => api.get(`/api/courses/${courseId}`),
  update: (courseId, courseData) => api.put(`/api/courses/${courseId}`, courseData),
  delete: (courseId) => api.delete(`/api/courses/${courseId}`),
};

export const materialAPI = {
  getAll: (courseId) => api.get(`/api/courses/${courseId}/materials`),
  create: (courseId, materialData) => api.post(`/api/courses/${courseId}/materials`, materialData),
  getById: (courseId, materialId) => api.get(`/api/courses/${courseId}/materials/${materialId}`),
  update: (courseId, materialId, materialData) => api.put(`/api/courses/${courseId}/materials/${materialId}`, materialData),
  delete: (courseId, materialId) => api.delete(`/api/courses/${courseId}/materials/${materialId}`),
};

export const commentAPI = {
  getAll: (courseId, materialId) => api.get(`/api/courses/${courseId}/materials/${materialId}/comments`),
  create: (courseId, materialId, commentData) => api.post(`/api/courses/${courseId}/materials/${materialId}/comments`, commentData),
  delete: (courseId, materialId, commentId) => api.delete(`/api/courses/${courseId}/materials/${materialId}/comments/${commentId}`),
};

export default api;
