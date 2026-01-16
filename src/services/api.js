import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor for adding token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    if (response.data && response.data.success === false) {
      return Promise.reject(response.data.error);
    }
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      
      if (status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      
      const errorMessage = data?.error?.message || 
                          data?.message || 
                          error.message || 
                          'An error occurred';
      
      return Promise.reject({
        code: status,
        message: errorMessage,
        data: data?.error || data,
      });
    } else if (error.request) {
      return Promise.reject({
        code: 0,
        message: 'Network error. Please check your connection.',
      });
    } else {
      return Promise.reject({
        code: 500,
        message: error.message,
      });
    }
  }
);

export const authService = {
  login: async (credentials) => {
    return await api.post('/auth/login', credentials);
  },
  register: async (userData) => {
    return await api.post('/auth/register', userData);
  },
  getProfile: async () => {
    return await api.get('/auth/me');
  },
  updateProfile: async (data) => {
    return await api.put('/auth/profile', data);
  },
  changePassword: async (data) => {
    return await api.put('/auth/password', data);
  },
};

export const categoriesService = {
  getAll: async () => {
    return await api.get('/categories');
  },
  getById: async (id) => {
    return await api.get(`/categories/${id}`);
  },
  getBySlug: async (slug) => {
    return await api.get(`/categories/slug/${slug}`);
  },
  create: async (data) => {
    return await api.post('/categories', data);
  },
  update: async (id, data) => {
    return await api.put(`/categories/${id}`, data);
  },
  delete: async (id) => {
    return await api.delete(`/categories/${id}`);
  },
};

export const itemsService = {
  getAll: async (params = {}) => {
    return await api.get('/items', { params });
  },
  getById: async (id) => {
    return await api.get(`/items/${id}`);
  },
  search: async (query, params = {}) => {
    return await api.get('/items/search', { params: { q: query, ...params } });
  },
  getTrending: async (params = {}) => {
    return await api.get('/items/trending', { params });
  },
  getByCategory: async (slug, params = {}) => {
    return await api.get(`/items/category/${slug}`, { params });
  },
  update: async (id, data) => {
    return await api.put(`/items/${id}`, data);
  },
  delete: async (id) => {
    return await api.delete(`/items/${id}`);
  },
};

export const scrapeService = {
  scrapeSingle: async (data) => {
    return await api.post('/scrape/single', data);
  },
  scrapeBulk: async (data) => {
    return await api.post('/scrape/bulk', data);
  },
  refreshAll: async () => {
    return await api.post('/scrape/refresh');
  },
  getJobStatus: async (jobId) => {
    return await api.get(`/scrape/job/${jobId}`);
  },
  getJobs: async () => {
    return await api.get('/scrape/jobs');
  },
  getStatus: async () => {
    return await api.get('/scrape/status');
  },
  connect: async () => {
    return await api.post('/scrape/connect');
  },
  getSettings: async () => {
    return await api.get('/scrape/settings');
  },
  updateSettings: async (data) => {
    return await api.put('/scrape/settings', data);
  },
};

export const statsService = {
  getPlatformStats: async () => {
    return await api.get('/stats');
  },
  getCategoryStats: async () => {
    return await api.get('/stats/categories');
  },
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export default api;