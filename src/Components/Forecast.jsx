import cloudsImg from '../assets/clouds.png';
import clearImg from '../assets/clear.png';
import rainImg from '../assets/rain.png';
import drizzleImg from '../assets/drizzle.png';
import mistImg from '../assets/mist.png';
import snowImg from '../assets/snow.png';
import { convertTemp, getTempUnit } from '../utils/weatherUtils';

const Forecast = ({ forecastData, isFahrenheit }) => {
  if (!forecastData || forecastData.length === 0) return null;

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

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

  return (
    <div className="forecast fade-in">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-container">
        {forecastData.slice(0, 5).map((day, index) => (
          <div key={index} className="forecast-day">
            <p className="forecast-day-name">{getDayName(day.dt_txt)}</p>
            <img
              src={getWeatherIcon(day.weather[0].main)}
              alt={day.weather[0].main}
              className="forecast-icon"
            />
            <p className="forecast-temp">
              {convertTemp(day.main.temp_max, isFahrenheit)}{getTempUnit(isFahrenheit)}
            </p>
            <p className="forecast-min">
              {convertTemp(day.main.temp_min, isFahrenheit)}{getTempUnit(isFahrenheit)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
