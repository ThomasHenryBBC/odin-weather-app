export default function parseWeatherData(weatherData) {
  const { resolvedAddress, description, currentConditions, days } = weatherData;

  return {
    resolvedAddress,
    description,
    current: {
      temperature: currentConditions.temp,
      feelsLike: currentConditions.feelslike,
      humidity: currentConditions.humidity,
      windSpeed: currentConditions.windspeed,
      windDirection: currentConditions.winddir,
      icon: currentConditions.icon,
    },
    dailyForecasts: days.slice(0, 7).map((day) => ({
      date: day.datetime,
      temp: day.temp,
      icon: day.icon,
      uvIndex: day.uvindex,
    })),
  };
}
