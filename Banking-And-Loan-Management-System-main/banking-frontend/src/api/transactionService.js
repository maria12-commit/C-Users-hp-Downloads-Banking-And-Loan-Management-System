import api from './api';

export const deposit = async (accountId, amount) => {
  return await api.put(`/accounts/${accountId}/deposit`, { amount });
};

export const withdraw = async (accountId, amount) => {
  return await api.put(`/accounts/${accountId}/withdraw`, { amount });
};

export const getTransactions = async (accountId) => {
  return await api.get(`/transactions/account/${accountId}`);
};