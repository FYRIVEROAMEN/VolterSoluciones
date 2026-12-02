import axios from 'axios';

const volterApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 8000,
});

export const getServices = () => volterApi.get('/services');
export const createQuote = (quoteData) => volterApi.post('/quotes', quoteData);

export default volterApi;