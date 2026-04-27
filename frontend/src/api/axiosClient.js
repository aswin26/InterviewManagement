import axios from 'axios';

const client = axios.create({ baseURL: '/api' });

client.interceptors.response.use(
  (res) => res.data.data,
  (err) => Promise.reject(err.response?.data?.error || err.message)
);

export default client;
