import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', headers: { 'Content-Type': 'application/json' } });

export const expenseService = {
  list: (params) => api.get('/expenses', { params }).then(({ data }) => data),
  create: (expense) => api.post('/expenses', expense).then(({ data }) => data),
  update: (id, expense) => api.put(`/expenses/${id}`, expense).then(({ data }) => data),
  remove: (id) => api.delete(`/expenses/${id}`).then(({ data }) => data)
};
export const budgetService = {
  get: (month) => api.get('/budgets', { params: { month } }).then(({ data }) => data),
  save: (month, amount) => api.put(`/budgets/${month}`, { amount }).then(({ data }) => data)
};
export const apiMessage = (error) => error.response?.data?.message || (error.request ? 'Cannot reach the server. Check the API connection.' : 'The request could not be completed.');
export default api;
