import './styles/reset.css';
import './styles/styles.css';

import fetchWeather from './services/fetch-weather.js';
import parseWeatherData from './services/parse-data.js';

const weatherData = await fetchWeather('Gomersal, UK');
console.log('Weather Data:', weatherData);
const parsedData = parseWeatherData(weatherData);
console.log('Parsed Data:', parsedData);

console.log('Description:', parsedData.description);
