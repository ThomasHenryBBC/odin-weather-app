const API_KEY = '3EY73KPZR34D37PE5PDFT7E94';
const BASE_URL =
  'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function fetchWeather(city) {
  const data = await fetch(`${BASE_URL}${city}?key=${API_KEY}`);
  const json = await data.json();
  return json;
}

export default fetchWeather;
