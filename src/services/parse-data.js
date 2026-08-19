export default function parseWeatherData(weatherData) {
  // Implement the parsing logic here
  const description = weatherData.description; // Multi day outlook

  const currentTemperature = weatherData.currentConditions.temp;
  const currentFeelsLike = weatherData.currentConditions.feelslike;
  const currentHumidity = weatherData.currentConditions.humidity;
  const currentWindSpeed = weatherData.currentConditions.windspeed;
  const currentWindDirection = weatherData.currentConditions.winddir;
  const currentIcon = weatherData.currentConditions.icon;

  // Extract daily forecasts for the next 7 days
  const dailyForecasts = weatherData.days.slice(0, 7).map((day) => ({
    date: day.datetime,
    temp: day.temp,
    icon: day.icon,
    uvIndex: day.uvindex,
  }));

  return {
    description,
    current: {
      temperature: currentTemperature,
      feelsLike: currentFeelsLike,
      humidity: currentHumidity,
      windSpeed: currentWindSpeed,
      windDirection: currentWindDirection,
      icon: currentIcon,
    },
    dailyForecasts,
  };
}
