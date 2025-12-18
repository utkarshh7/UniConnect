import axios from 'axios';
import { API_BASE_URL } from './constants';

const api = axios.create({
  baseURL: API_BASE_URL, // Direct URL, no proxy needed
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const register = (userData) => api.post('/auth/register', userData);
export const login = (userData) => api.post('/auth/login', userData);


// Post CRUD operations
export const createPost = (postData) => api.post('/post', postData);
export const getPost = (id) => api.get(`/post/${id}`);
export const updatePost = (id, postData) => api.put(`/post/${id}`, postData);
export const deletePost = (id, data) => api.delete(`/post/${id}`, { data });
export const likePost = (id, data) => api.put(`/post/${id}/like_dislike`, data);
export const getTimeline = (id) => api.get(`/post/${id}/timeline`);

// User CRUD operations
export const getAllUsers = () => api.get('/user');
export const getUser = (id) => api.get(`/user/${id}`);
export const updateUser = (id, userData) => api.put(`/user/${id}`, userData);
export const deleteUser = (id, data) => api.delete(`/user/${id}`, { data });
export const followUser = (id, data) => api.put(`/user/${id}/follow`, data);
export const unfollowUser = (id, data) => api.put(`/user/${id}/unfollow`, data);
// Upload API
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export default api;