import { useState, useCallback } from 'react';

const API_KEY = "02ad607c41c2dcd66f5ad3b9cba51eee";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather
      const weatherResponse = await fetch(
        `${BASE_URL}/weather?units=metric&q=${city}&appid=${API_KEY}`
      );
      
      if (weatherResponse.status === 404) {
        throw new Error('City not found. Please check the city name.');
      }
      
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather data. Please try again.');
      }
      
      const weather = await weatherResponse.json();
      setWeatherData(weather);
      
      // Fetch 5-day forecast
      const forecastResponse = await fetch(
        `${BASE_URL}/forecast?units=metric&q=${city}&appid=${API_KEY}`
      );
      
      if (forecastResponse.ok) {
        const forecast = await forecastResponse.json();
        // Filter to get one forecast per day (every 8th item = 24 hours)
        const dailyForecast = forecast.list.filter((item, index) => index % 8 === 0);
        setForecastData(dailyForecast);
      }
      
      setError(null);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather by coordinates
      const weatherResponse = await fetch(
        `${BASE_URL}/weather?units=metric&lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );
      
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather for your location.');
      }
      
      const weather = await weatherResponse.json();
      setWeatherData(weather);
      
      // Fetch forecast by coordinates
      const forecastResponse = await fetch(
        `${BASE_URL}/forecast?units=metric&lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );
      
      if (forecastResponse.ok) {
        const forecast = await forecastResponse.json();
        const dailyForecast = forecast.list.filter((item, index) => index % 8 === 0);
        setForecastData(dailyForecast);
      }
      
      setError(null);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    fetchWeather,
    fetchWeatherByCoords
  };
};