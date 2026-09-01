import axios from 'axios';
import { API_CONFIG } from '../config/constants';

const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetch weather data for Guarda, Portugal
 * @returns {Promise<Object>} Weather data
 */
export const fetchWeather = async () => {
  try {
    const response = await axios.get(WEATHER_API_URL, {
      params: {
        q: API_CONFIG.WEATHER_LOCATION,
        appid: API_CONFIG.WEATHER_API_KEY,
        units: 'metric',
        lang: 'pt',
      },
    });

    return {
      success: true,
      data: {
        temperature: Math.round(response.data.main.temp),
        feelsLike: Math.round(response.data.main.feels_like),
        humidity: response.data.main.humidity,
        windSpeed: Math.round(response.data.wind.speed * 3.6), // Convert m/s to km/h
        description: response.data.weather[0].description,
        icon: response.data.weather[0].main,
        city: response.data.name,
        country: response.data.sys.country,
        lastUpdate: new Date(),
      },
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return {
      success: false,
      error: error.message,
      data: null,
    };
  }
};

/**
 * Get mock weather data for development
 * @returns {Object} Mock weather data
 */
export const getMockWeather = () => {
  return {
    success: true,
    data: {
      temperature: 18,
      feelsLike: 16,
      humidity: 65,
      windSpeed: 12,
      description: 'Céu parcialmente nublado',
      icon: 'Clouds',
      city: 'Guarda',
      country: 'PT',
      lastUpdate: new Date(),
    },
  };
};