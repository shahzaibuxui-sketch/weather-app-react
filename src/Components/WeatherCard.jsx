import humidityImg from '../assets/humidity.png';
import windImg from '../assets/wind.png';
import cloudsImg from '../assets/clouds.png';
import clearImg from '../assets/clear.png';
import rainImg from '../assets/rain.png';
import drizzleImg from '../assets/drizzle.png';
import mistImg from '../assets/mist.png';
import snowImg from '../assets/snow.png';
import { convertTemp, getTempUnit } from '../utils/weatherUtils';

const WeatherCard = ({ weatherData, isFahrenheit }) => {
  const getWeatherIcon = (condition) => {
    const icons = {
      Clouds: cloudsImg,
      Clear: clearImg,
      Rain: rainImg,
      Drizzle: drizzleImg,
      Mist: mistImg,
      Snow: snowImg
    };
    return icons[condition] || clearImg;
  };

  if (!weatherData) return null;

  const weatherCondition = weatherData.weather[0].main;
  const temp = convertTemp(weatherData.main.temp, isFahrenheit);
  const tempUnit = getTempUnit(isFahrenheit);
  const feelsLike = convertTemp(weatherData.main.feels_like, isFahrenheit);

  return (
    <div className="weather fade-in">
      <img
        src={getWeatherIcon(weatherCondition)}
        className="weather-icon"
        alt={weatherCondition}
      />
      <h1 className="temp">{temp}{tempUnit}</h1>
      <p className="feels-like">Feels like {feelsLike}{tempUnit}</p>
      <h2 className="city">{weatherData.name}, {weatherData.sys.country}</h2>
      <p className="weather-description">{weatherData.weather[0].description}</p>
      
      <div className="details">
        <div className="col">
          <img src={humidityImg} alt="humidity" />
          <div>
            <p className="humidity">{weatherData.main.humidity}%</p>
            <p>Humidity</p>
          </div>
        </div>
        <div className="col">
          <img src={windImg} alt="wind" />
          <div>
            <p className="wind">{weatherData.wind.speed} km/h</p>
            <p>Wind Speed</p>
          </div>
        </div>
      </div>
      
      <div className="additional-info">
        <div className="info-item">
          <span>Pressure</span>
          <span>{weatherData.main.pressure} hPa</span>
        </div>
        <div className="info-item">
          <span>Visibility</span>
          <span>{(weatherData.visibility / 1000).toFixed(1)} km</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
