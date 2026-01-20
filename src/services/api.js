import axios from 'axios';

const API_KEY = 't2On0w9hkjQNrfnKEaO7FhsVrfPLXZS2';
const BASE_URL = 'https://interview-api.memtime-demo.deno.net/api/v1';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// Request interceptor for debugging
apiClient.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Network Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Client APIs
export const getClients = async (params = {}) => {
  const response = await apiClient.get('/clients', { params });
  return response.data;
};

export const getClientProjects = async (clientId, params = {}) => {
  const response = await apiClient.get(`/clients/${clientId}/projects`, { params });
  return response.data;
};

// Project APIs
export const getProjectTasks = async (projectId, params = {}) => {
  const response = await apiClient.get(`/projects/${projectId}/tasks`, { params });
  return response.data;
};

// Time Entry APIs
export const getTimeEntries = async (params = {}) => {
  const response = await apiClient.get('/time-entries', { params });
  return response.data;
};

export const createTimeEntry = async (data) => {
  const response = await apiClient.post('/time-entries', data);
  return response.data;
};

export const updateTimeEntry = async (id, data) => {
  const response = await apiClient.put(`/time-entries/${id}`, data);
  return response.data;
};

export default apiClient;
