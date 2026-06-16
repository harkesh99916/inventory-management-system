import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

export const getErrorMessage = (error) =>
  error?.response?.data?.detail || error?.message || 'Something went wrong.';

export default api;
