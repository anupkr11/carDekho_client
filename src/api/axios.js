import axios from 'axios';

const API = axios.create({
  baseURL: '' // empty as we use Vite proxy for /api prefix
});

// Request interceptor to attach JWT
API.interceptors.request.use(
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

export default API;
