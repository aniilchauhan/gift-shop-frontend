import axios from 'axios';
import { API_URL } from './config';

const apiClient = axios.create({ baseURL: API_URL });

let currentToken: string | null = null;

export function setAuthToken(token: string | null) {
  currentToken = token;
}

apiClient.interceptors.request.use((config) => {
  config.headers = config.headers ?? {};
  if (currentToken) {
    config.headers['Authorization'] = `Bearer ${currentToken}`;
  }
  // Add default brand for web
  config.headers['x-brand'] = 'gifts';
  return config;
});

export default apiClient;
