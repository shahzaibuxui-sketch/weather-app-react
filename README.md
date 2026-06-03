# 🌤️ Weather App — React

A real-time weather application built with React and Vite. Search any city or use your location to get current weather conditions and a 5-day forecast.

## 🌐 Live Demo
[View Live →](https://weather-app-react-shahzaib.vercel.app)

## ✨ Features

- **Live Weather Data** — fetches real-time weather from OpenWeatherMap API
- **5-Day Forecast** — daily forecast with min/max temperatures
- **GPS Location** — detect current location automatically via browser Geolocation API
- **°C / °F Toggle** — switch between Celsius and Fahrenheit instantly
- **Search History** — recent searches saved to localStorage with clear option
- **Dynamic Backgrounds** — background gradient changes based on weather condition
- **Weather Icons** — condition-specific icons (Clear, Clouds, Rain, Snow, Drizzle, Mist)
- **Loading & Error States** — dedicated spinner and error message components
- **Fade-in Animations** — smooth transitions when weather data loads

## 🛠️ Built With

- React 18
- Vite
- JavaScript (ES6+)
- CSS3 (Flexbox, Animations, CSS Variables)
- OpenWeatherMap API
- Browser Geolocation API
- localStorage

## 📦 Components

```
src/
├── App.jsx                    # Root component, state management
├── hooks/
│   └── useWeather.js          # Custom hook for API calls
├── Components/
│   ├── SearchBar.jsx          # Search input with history dropdown
│   ├── WeatherCard.jsx        # Current weather display
│   ├── Forecast.jsx           # 5-day forecast strip
│   ├── LoadingSpinner.jsx     # Loading state
│   └── ErrorMessage.jsx       # Error state with retry
└── utils/
    └── weatherUtils.js        # Helper functions
```

## 🚀 Getting Started

1. Clone the repo
   ```bash
   git clone https://github.com/shahzaibuxui-sketch/weather-app-react.git
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Run the development server
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser

## 🔮 Future Improvements

- Hourly forecast breakdown
- Weather alerts and notifications
- Multi-city comparison
- Dark/light mode toggle

## 👤 Author

**Shahzaib Waheed**
- Portfolio: [shahzaibuxui-sketch.github.io/portfolio](https://shahzaibuxui-sketch.github.io/portfolio)
- LinkedIn: [linkedin.com/in/shahzaibwaheed](https://linkedin.com/in/shahzaibwaheed)
- GitHub: [github.com/shahzaibuxui-sketch](https://github.com/shahzaibuxui-sketch)
