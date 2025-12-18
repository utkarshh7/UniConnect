export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const BRAND_COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  green: '#1A8917',
};

// For Navbar modal imports
export const API = {
  login: (data) => import('./api').then(module => module.login(data)),
  register: (data) => import('./api').then(module => module.register(data)),
};