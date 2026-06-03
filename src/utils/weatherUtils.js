// Weather condition backgrounds
export const weatherBackgrounds = {
  Clear: 'linear-gradient(135deg, #00feba, #5b548a)',
  Clouds: 'linear-gradient(135deg, #8e9eab, #eef2f3)',
  Rain: 'linear-gradient(135deg, #3a7bd5, #3a6073)',
  Drizzle: 'linear-gradient(135deg, #89f7fe, #66a6ff)',
  Mist: 'linear-gradient(135deg, #bdc3c7, #2c3e50)',
  Snow: 'linear-gradient(135deg, #e6dada, #274046)',
  Thunderstorm: 'linear-gradient(135deg, #232526, #414345)',
  default: 'linear-gradient(135deg, #00feba, #5b548a)'
};

export const getWeatherBackground = (condition) => {
  return weatherBackgrounds[condition] || weatherBackgrounds.default;
};

// Search history management
export const getSearchHistory = () => {
  const history = localStorage.getItem('weatherSearchHistory');
  return history ? JSON.parse(history) : [];
};

export const addToSearchHistory = (city) => {
  let history = getSearchHistory();
  // Remove if already exists
  history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
  // Add to beginning
  history.unshift(city);
  // Keep only last 5
  history = history.slice(0, 5);
  localStorage.setItem('weatherSearchHistory', JSON.stringify(history));
  return history;
};

// Temperature conversion
export const convertTemp = (celsius, toFahrenheit) => {
  if (toFahrenheit) {
    return Math.round((celsius * 9/5) + 32);
  }
  return Math.round(celsius);
};

export const getTempUnit = (isFahrenheit) => {
  return isFahrenheit ? '°F' : '°c';
};