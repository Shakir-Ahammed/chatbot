import api from './api';

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  const { data } = response.data;
  if (data && data.tokens) {
    localStorage.setItem('accessToken', data.tokens.access_token);
    localStorage.setItem('refreshToken', data.tokens.refresh_token);
  }
  return response.data;
};

export const register = async (email, password, fullName) => {
  const response = await api.post('/auth/register', { 
    email, 
    password,
    name: fullName 
  });
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  window.location.href = '/login';
};

export const getCurrentUser = async () => {
  const response = await api.get('/users/me');
  return response.data.data;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('accessToken');
};

export const getGoogleLoginUrl = async () => {
  const response = await api.get('/auth/google/login');
  return response.data.data.authorization_url;
};

export const googleCallback = async (code) => {
  const response = await api.get(`/auth/google/callback?code=${code}`);
  const { data } = response.data;
  if (data && data.tokens) {
    localStorage.setItem('accessToken', data.tokens.access_token);
    localStorage.setItem('refreshToken', data.tokens.refresh_token);
  }
  return response.data;
};
