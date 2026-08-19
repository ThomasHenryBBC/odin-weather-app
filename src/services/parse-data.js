export default function parseWeatherData(weatherData) {
  const { resolvedAddress, description, currentConditions, days } = weatherData;

  return {
    resolvedAddress,
    description,
    current: {
      temperatureF: currentConditions.temp,
      temperatureC: convertToCelsius(currentConditions.temp),
      feelsLike: currentConditions.feelslike,
      humidity: currentConditions.humidity,
      windSpeed: currentConditions.windspeed,
      windDirection: currentConditions.winddir,
      icon: currentConditions.icon,
    },
    dailyForecasts: days.slice(0, 7).map((day) => ({
      date: day.datetime,
      tempF: day.temp,
      tempC: convertToCelsius(day.temp),
      icon: day.icon,
      uvIndex: day.uvindex,
    })),
  };
}

function convertToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}
