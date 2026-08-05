import api from './axios';

export type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  expense_date: string;
  user_id: number;
};

export type CreateExpensePayload = {
  title: string;
  amount: number;
  category: string;
  expense_date: string;
};

export const getExpenses = async (params?: {
  category?: string;
  startDate?: string;
  endDate?: string;
}) => {
  const response = await api.get('/expenses', { params });
  return response.data;
};

export const createExpense = async (expense: CreateExpensePayload) => {
  const response = await api.post('/expenses', expense);
  return response.data;
};

export const updateExpense = async (
  id: number,
  expense: CreateExpensePayload
) => {
  const response = await api.put(`/expenses/${id}`, expense);
  return response.data;
};

export const deleteExpense = async (id: number) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};

export const getSummary = async () => {
  const response = await api.get('/expenses/summary');
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get('/expenses/categories');
  return response.data;
};

export const getMonthlySummary = async () => {
  const response = await api.get('/expenses/monthly');
  return response.data;
};