import { useState, useCallback, useEffect } from 'react';
import './App.css';
import SearchBar from './Components/SearchBar';
import WeatherCard from './Components/WeatherCard';
import Forecast from './Components/Forecast';
import LoadingSpinner from './Components/LoadingSpinner';
import ErrorMessage from './Components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { getWeatherBackground, addToSearchHistory } from './utils/weatherUtils';

function App() {
  const [isFahrenheit, setIsFahrenheit] = useState(false);
  const { weatherData, forecastData, loading, error, fetchWeather, fetchWeatherByCoords } = useWeather();

  const handleSearch = useCallback((city) => {
    fetchWeather(city);
    addToSearchHistory(city);
  }, [fetchWeather]);

  const handleLocationRequest = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          alert('Unable to retrieve your location. Please allow location access or search for a city.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  }, [fetchWeatherByCoords]);

  const toggleTempUnit = () => {
    setIsFahrenheit(prev => !prev);
  };

  const weatherCondition = weatherData?.weather[0]?.main || 'default';
  const backgroundGradient = getWeatherBackground(weatherCondition);

  return (
    <div className="app-container">
      <div className="card" style={{ background: backgroundGradient }}>
        <SearchBar 
          onSearch={handleSearch} 
          onLocationRequest={handleLocationRequest}
          loading={loading}
        />

        <div className="temp-toggle">
          <button 
            onClick={toggleTempUnit} 
            className={`toggle-btn ${!isFahrenheit ? 'active' : ''}`}
          >
            °C
          </button>
          <button 
            onClick={toggleTempUnit} 
            className={`toggle-btn ${isFahrenheit ? 'active' : ''}`}
          >
            °F
          </button>
        </div>

        {loading && <LoadingSpinner />}

        {error && !loading && (
          <ErrorMessage 
            message={error} 
            onRetry={() => weatherData?.name && handleSearch(weatherData.name)}
          />
        )}

        {!loading && !error && weatherData && (
          <>
            <WeatherCard weatherData={weatherData} isFahrenheit={isFahrenheit} />
            <Forecast forecastData={forecastData} isFahrenheit={isFahrenheit} />
          </>
        )}

        {!loading && !error && !weatherData && (
          <div className="welcome-message">
            <p>Search for a city or use your location to get weather information</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
