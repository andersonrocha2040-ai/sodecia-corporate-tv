import { useState, useEffect } from 'react';
import { fetchWeather, getMockWeather } from '../services/weatherService';
import { API_CONFIG } from '../config/constants';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      setLoading(true);
      
      // Check if API key is demo or not set
      if (API_CONFIG.WEATHER_API_KEY === 'demo_key') {
        setWeather(getMockWeather().data);
        setError(null);
      } else {
        const result = await fetchWeather();
        if (result.success) {
          setWeather(result.data);
          setError(null);
        } else {
          setError(result.error);
          // Fallback to mock data
          setWeather(getMockWeather().data);
        }
      }
      
      setLoading(false);
    };

    loadWeather();

    // Set up interval for periodic updates
    const interval = setInterval(loadWeather, API_CONFIG.WEATHER_UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return { weather, loading, error };
};