import { useState, useEffect } from 'react';
import { fetchCompanyData } from '../services/dataService';
import { DASHBOARD_SETTINGS } from '../config/constants';

export const useCompanyData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchCompanyData();
      
      if (result.success) {
        setData(result.data);
        setError(null);
      } else {
        setData(result.data); // Use mock data
        setError(result.error);
      }
      
      setLastUpdate(new Date());
      setLoading(false);
    };

    loadData();

    // Set up interval for periodic updates
    const interval = setInterval(loadData, DASHBOARD_SETTINGS.REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return { data, loading, error, lastUpdate };
};