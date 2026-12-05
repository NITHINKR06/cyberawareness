import axios from 'axios';
import { auth } from '../config/firebase';
import { toastService } from '../utils/toast';

const normalizeApiBaseUrl = (rawUrl?: string) => {
  const trimmed = rawUrl?.trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProtocol.endsWith('/api') ? withProtocol : `${withProtocol}/api`;
};

// Use VITE_API_URL when configured, otherwise relative /api in production or localhost in dev
const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL) ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

// Export API base URL for use in components that need direct fetch calls
export const getApiBaseUrl = () => {
  return API_BASE_URL;
};

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for session cookies
  headers: {
    'Content-Type': 'application/json'
  }
});

export const DEMO_TOKEN_KEY = 'demoAuthToken';
export const DEMO_USER_KEY = 'demoAuthUser';

export async function getFirebaseIdToken() {
  const demoToken = localStorage.getItem(DEMO_TOKEN_KEY);
  if (demoToken) return demoToken;
  await auth.authStateReady();
  return auth.currentUser?.getIdToken();
}

api.interceptors.request.use(async (config) => {
  const token = await getFirebaseIdToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors (connection refused, server down, etc.)
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      console.error('API Error: Backend server is not running or unreachable.');
      window.dispatchEvent(new CustomEvent('walrus:server-waking'));
      toastService.error('Server is waking up. Please wait a moment…');
    }
    // Handle timeout errors
    else if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      console.error('API Error: Request timeout. Server may be slow or unavailable.');
      window.dispatchEvent(new CustomEvent('walrus:server-waking'));
      toastService.error('Server is waking up. Please wait a moment…');
    }
    // Handle Render gateway / cold-start errors
    else if ([502, 503, 504].includes(error.response?.status)) {
      console.error('API Error: Gateway/unavailable', error.response?.status);
      window.dispatchEvent(new CustomEvent('walrus:server-waking'));
      toastService.error('Server is waking up. Please wait a moment…');
    }
    // Handle specific error codes
    else if (error.response?.status === 501) {
      console.error('API Error: 501 - Not Implemented', error.response?.data);
      toastService.error('This feature is not yet implemented on the server.');
    }
    else if (error.response?.status === 401) {
      console.error('API Error: 401 - Unauthorized', error.response?.data);
      toastService.error('Authentication required. Please log in.');
    }
    else if (error.response?.status === 403) {
      console.error('API Error: 403 - Forbidden', error.response?.data);
      toastService.error('You do not have permission to access this resource.');
    }
    else if (error.response?.status === 404) {
      console.error('API Error: 404 - Not Found', error.response?.data);
      toastService.error('The requested resource was not found.');
    }
    // Handle other server errors (5xx) and client errors (4xx)
    else if (error.response?.status >= 400) {
      console.error('API Error:', error.response.status, error.response?.data);
      toastService.error('Please try again later.');
    }
    // Handle connection refused or other connection errors
    else if (error.code === 'ECONNREFUSED' || error.code === 'ERR_CONNECTION_REFUSED') {
      console.error('API Error: Connection refused. Server may be down.');
      toastService.error('Please try again later.');
    }
    
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
    }
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
    }
    return response.data;
  },

  demoLogin: async () => {
    const response = await api.post('/auth/demo-login', { role: 'user' });
    if (response.data?.token) {
      localStorage.setItem(DEMO_TOKEN_KEY, response.data.token);
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(response.data.user));
    }
    return response.data;
  },

  clearDemoAuth: () => {
    localStorage.removeItem(DEMO_TOKEN_KEY);
    localStorage.removeItem(DEMO_USER_KEY);
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem(DEMO_TOKEN_KEY);
    localStorage.removeItem(DEMO_USER_KEY);
  },

  verify: async () => {
    const response = await api.get('/auth/verify');
    return response.data;
  }
};

// Add this new service to the file
export const timeMachineService = {
  getScenariosByEra: async (year: number) => {
    const response = await api.get(`/scenarios/era/${year}`);
    return response.data;
  },
};

// ADD THIS NEW FUNCTION to backendApi.ts

// Convenience function for the vulnerable analyzer
export const analyzeContentVulnerable = async (inputType: string, inputContent: string) => {
  const response = await api.post('/analyzer/analyze-vulnerable', { inputType, inputContent });
  return response.data;
};

// Report Services (Public - no auth required)
export const reportService = {
  submit: async (reportData: {
    scamType: string;
    description: string;
    websiteUrl?: string;
    phoneNumber?: string;
    emailAddress?: string;
    severity: string;
    // Enhanced complaint fields
    fullName?: string;
    mobile?: string;
    gender?: string;
    dob?: string;
    spouse?: string;
    relationWithVictim?: string;
    personalEmail?: string;
    houseNo?: string;
    streetName?: string;
    colony?: string;
    village?: string;
    tehsil?: string;
    district?: string;
    state?: string;
    country?: string;
    policeStation?: string;
    pincode?: string;
  }) => {
    const response = await api.post('/reports', reportData);
    return response.data;
  },

  downloadPDF: async (reportId: string) => {
    const response = await api.get(`/reports/pdf/${reportId}`, {
      responseType: 'blob'
    });
    return response.data;
  },

  getMyReports: async () => {
    const response = await api.get('/reports/my-reports');
    return response.data;
  },

  getSessionReports: async (sessionId: string) => {
    const response = await api.get(`/reports/session/${sessionId}`);
    return response.data;
  },

  getRecentReports: async () => {
    const response = await api.get('/reports/recent');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/reports/stats');
    return response.data;
  }
};

// Analyzer Services (Public - no auth required)
export const analyzerService = {
  analyze: async (inputType: string, inputContent: string) => {
    const response = await api.post('/analyzer/analyze', { inputType, inputContent });
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/analyzer/history');
    return response.data;
  },

  getSessionHistory: async (sessionId: string) => {
    const response = await api.get(`/analyzer/session/${sessionId}`);
    return response.data;
  }
};

// OCR Services
export const ocrService = {
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/ocr/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};

// User Services
export const userService = {
  getProfile: async () => {
    const response = await api.get('/user/profile');
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/user/history');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/user/stats');
    return response.data;
  },

  updatePoints: async (points: number, reason: string) => {
    const response = await api.post('/user/points', { points, reason });
    return response.data;
  },

  completeModule: async (moduleId: string, score: number, totalQuestions: number) => {
    const response = await api.post('/user/modules/complete', { moduleId, score, totalQuestions });
    return response.data;
  },

  getLeaderboard: async (limit?: number) => {
    const response = await api.get('/user/leaderboard', { params: { limit } });
    return response.data;
  },

  deleteAccount: async () => {
    const response = await api.delete('/user/account');
    return response.data;
  }
};

// Community Services
export const communityService = {
  initializeTopics: async () => {
    const response = await api.post('/community/topics/init');
    return response.data;
  },

  getTopics: async () => {
    const response = await api.get('/community/topics');
    return response.data;
  },

  getPosts: async (params: {
    topicId?: string;
    page?: number;
    limit?: number;
    sort?: 'recent' | 'popular' | 'views';
  }) => {
    const response = await api.get('/community/posts', { params });
    return response.data;
  },

  getPostDetails: async (postId: string) => {
    const response = await api.get(`/community/posts/${postId}`);
    return response.data;
  },

  createPost: async (postData: {
    title: string;
    content: string;
    topicId: string;
    tags?: string[];
  }) => {
    const response = await api.post('/community/posts', postData);
    return response.data;
  },

  createComment: async (postId: string, content: string) => {
    const response = await api.post(`/community/posts/${postId}/comments`, { content });
    return response.data;
  },

  likePost: async (postId: string) => {
    const response = await api.post(`/community/posts/${postId}/like`);
    return response.data;
  }
};

// Config Services
export const configService = {
  getValidationRules: async () => {
    const response = await api.get('/config/validation-rules');
    return response.data;
  },

  updateValidationRules: async (rules: any) => {
    const response = await api.put('/config/validation-rules', rules);
    return response.data;
  }
};

// Session Service
export const sessionService = {
  getSessionId: async () => {
    const response = await api.get('/health');
    return response.data.sessionId;
  }
};

// Export convenience functions for ScamAnalyzer component
export const analyzeContent = async (inputType: string, inputContent: string) => {
  const response = await analyzerService.analyze(inputType, inputContent);
  // Store session ID if returned
  if (response.sessionId) {
    localStorage.setItem('sessionId', response.sessionId);
  }
  return response;
};

export const getSessionAnalysisHistory = async (sessionId: string) => {
  return analyzerService.getSessionHistory(sessionId);
};

// Export convenience functions for ReportScam component
export const submitScamReport = async (reportData: any) => {
  const response = await reportService.submit(reportData);
  // Store session ID if returned
  if (response.sessionId) {
    localStorage.setItem('sessionId', response.sessionId);
  }
  return response;
};

export const getSessionReports = async (sessionId: string) => {
  return reportService.getSessionReports(sessionId);
};

// Helper function to get current session ID
export const getSessionId = () => {
  return localStorage.getItem('sessionId');
};

// Helper function to check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('authToken');
};

// Keep-alive service to prevent Render server from sleeping
export const keepAliveService = {
  ping: async () => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error(`Server responded with status ${response.status}`);
      }
      return response;
    } catch (error) {
      console.warn('Keep-alive ping failed:', error);
      return null;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }
};

// Export the api instance for custom requests
export default api;
