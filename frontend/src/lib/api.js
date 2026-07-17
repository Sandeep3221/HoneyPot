import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

export const getStats = async () => {
  try {
    const response = await api.get('/stats');
    return response.data;
  } catch (error) {
    console.error('API Error (getStats):', error);
    throw error;
  }
};

export const getRecentAttacks = async () => {
  try {
    const response = await api.get('/stats/recent');
    return response.data;
  } catch (error) {
    console.error('API Error (getRecentAttacks):', error);
    throw error;
  }
};

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const logout = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const checkAuth = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export default api;
