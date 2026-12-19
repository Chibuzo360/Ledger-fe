import axios from 'axios';

const api = axios.create({
  // CHANGED: reads VITE_API_URL in production, falls back to localhost in dev
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Automatically handle expired tokens
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // CHANGED: a 401 from the login request itself means "wrong password",
    // not "session expired", so don't reload the page and wipe the error message
    const isLoginRequest = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLoginRequest) {
      // CHANGED: clear all three keys, not just the token
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('identifier');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;