// ================= API SERVICE =================
import axios from 'axios';

const API_URL = '/api';

// ================= AXIOS INSTANCE =================
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// ================= ERROR HANDLER =================
export const handleAPIError = (error) => {
  return {
    message:
      error.response?.data?.error ||
      error.message ||
      'An error occurred',
    status: error.response?.status,
    details: error.response?.data
  };
};

// ================= TOKEN MANAGEMENT =================
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

// Load token on app start
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}

// ================= INTERCEPTORS =================

// Request interceptor (attach token)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (handle auth errors)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Token expired or invalid → logout
      setAuthToken(null);
      window.location.href = '/auth';
    }

    return Promise.reject(error);
  }
);

// ================= AUTH =================
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  getUsers: () => apiClient.get('/auth/users'),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  validateResetToken: (token) => apiClient.get(`/auth/validate-reset-token/${token}`),
  resetPassword: (token, password, confirmPassword) =>
    apiClient.post('/auth/reset-password', { token, password, confirmPassword })
};

// ================= PASSWORD RESET (Convenience exports) =================
export const forgotPassword = (email) => {
  return authAPI.forgotPassword(email)
    .then(res => res.data)
    .catch(err => ({ success: false, error: handleAPIError(err).message }));
};

export const validateResetToken = (token) => {
  return authAPI.validateResetToken(token)
    .then(res => res.data)
    .catch(err => ({ success: false, error: handleAPIError(err).message }));
};

export const resetPassword = (token, password, confirmPassword) => {
  return authAPI.resetPassword(token, password, confirmPassword)
    .then(res => res.data)
    .catch(err => ({ success: false, error: handleAPIError(err).message }));
};





export default apiClient;