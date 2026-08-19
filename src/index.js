import './styles/reset.css';
import './styles/styles.css';

import fetchWeather from './services/fetch-weather.js';
import parseWeatherData from './services/parse-data.js';

const form = document.getElementById('location-form');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const locationInput = document.getElementById('location-input');
  const location = locationInput.value.trim();
  if (location) {
    try {
      const weatherData = await fetchWeather(location);
      const parsedData = parseWeatherData(weatherData);
      console.log('Parsed Data:', parsedData);
      // You can now use the parsedData to update the UI as needed
    } catch (error) {
      console.error('Error fetching weather data:', error);
    }
  }
});
