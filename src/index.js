import './styles/reset.css';
import './styles/styles.css';

import fetchWeather from './services/fetch-weather.js';

const weatherData = await fetchWeather('Manchester');
console.log('Weather Data:', weatherData);
