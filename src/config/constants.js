// API Configuration
export const API_CONFIG = {
  WEATHER_API_KEY: process.env.VITE_WEATHER_API_KEY || 'demo_key',
  WEATHER_LOCATION: 'Guarda,PT',
  WEATHER_UPDATE_INTERVAL: 30 * 60 * 1000, // 30 minutes
  COMPANY_DATA_URL: process.env.VITE_COMPANY_DATA_URL || '/data/company-data.json',
};

// Colors
export const COLORS = {
  PRIMARY: '#0F2647',
  PRIMARY_DARK: '#0B1B33',
  ACCENT: '#2E7D32',
  ACCENT_LIGHT: '#00A651',
  BG_DARK: '#121212',
  BG_SECONDARY: '#1E1E1E',
  TEXT_PRIMARY: '#FFFFFF',
  TEXT_SECONDARY: '#B0B0B0',
  BORDER: '#2D2D2D',
  SUCCESS: '#00A651',
  WARNING: '#FF9800',
  ERROR: '#F44336',
  INFO: '#2196F3',
};

// Neutral project identity. Configure organization-specific values outside source control.
export const COMPANY_INFO = {
  NAME: 'Organização',
  FULL_NAME: 'Painel Corporativo',
  LOCATION: 'Guarda, Portugal',
  TAGLINE: 'Informação clara para equipas',
};

// Dashboard Settings
export const DASHBOARD_SETTINGS = {
  REFRESH_INTERVAL: 60 * 1000, // 1 minute
  ANIMATION_DURATION: 300,
  TIME_FORMAT: 'HH:mm:ss',
  DATE_FORMAT: 'dd/MM/yyyy',
};
