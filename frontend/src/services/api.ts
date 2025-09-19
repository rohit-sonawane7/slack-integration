import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:4000/api',
});

export async function getScanState() {
  const { data } = await api.get('/scans');
  return data;
}

export async function triggerScan() {
  const { data } = await api.post('/scan');
  return data;
}

export default api;
