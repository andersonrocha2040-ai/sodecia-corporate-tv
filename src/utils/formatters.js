import { format } from 'date-fns';
import { ptPT } from 'date-fns/locale';

/**
 * Format time as HH:mm:ss
 */
export const formatTime = (date) => {
  return format(date, 'HH:mm:ss', { locale: ptPT });
};

/**
 * Format date as dd/MM/yyyy
 */
export const formatDate = (date) => {
  return format(date, 'dd/MM/yyyy', { locale: ptPT });
};

/**
 * Format date and time
 */
export const formatDateTime = (date) => {
  return format(date, 'dd/MM/yyyy HH:mm', { locale: ptPT });
};

/**
 * Format relative time (e.g., "há 2 horas")
 */
export const formatRelativeTime = (date) => {
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'agora';
  if (minutes < 60) return `há ${minutes} min`;
  if (hours < 24) return `há ${hours}h`;
  if (days < 7) return `há ${days}d`;
  
  return formatDate(date);
};

/**
 * Format large numbers with thousands separator
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat('pt-PT').format(num);
};

/**
 * Format currency in EUR
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
};