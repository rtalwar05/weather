/* eslint-disable @next/next/no-img-element */
import React from 'react';
import axios from 'axios';
import { useEffect } from 'react';
import { WeatherForecastDay } from '../weatherData';

export default function TodayForecast() {
  const [forecast, setForecast] = React.useState<WeatherForecastDay[]>();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await axios.get('http://api.weatherapi.com/v1/forecast.json', {
          params: {
            key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
            q: 'Hong Kong',
            days: 1,
          },
        });
        setForecast(response.data.forecast.forecastday);
        setLoading(false);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
          setLoading(false);
        }
      }
    };
    fetchForecast();
  }, []);

  return (
    <div className="container flex-col flex bg-purple-100 p-4 rounded-lg items-center shadow-md w-150 ">
      <h1 className="text-2xl font-bold text-purple-800 mb-1">Today&apos;s Weather Forecast</h1>
      {loading && <div className="flex flex-col ">Weather Loading...</div>}
      {error && <div className="flex flex-col">Error: {error}</div>}
      {forecast &&
        forecast.map((day, index) => (
          <div key={index} className="text-purple-800 justify-center items-center mb-4">
            <h2 className="text-l font-bold text-center">{day.date}</h2>
            <p className="text-purple-800 text-lg text-center">{day.day.condition.text}</p>
            <span className="flex flex-row items-center justify-between w-full text-center">
              <span className="flex flex-col text-center">
                <img className="w-40 h-40 object-contain" src={day.day.condition.icon} alt={day.day.condition.text} />
              </span>
              <span className="flex flex-col text-left">
                <p className="text-purple-800 text-4xl ">
                  {day.day.avgtemp_c} °C
                  <span className="text-purple-800 text-sm"> | {day.day.avgtemp_f} °F </span>
                </p>
                <span>
                  Max: {day.day.maxtemp_c}°C | Min: {day.day.mintemp_c}°C
                </span>
                <p className="text-purple-800 text-lg">Humidity: {day.day.avghumidity}%</p>
                <p className="text-purple-800 text-lg">Wind: {day.day.maxwind_kph} kph</p>
              </span>
            </span>
            <span>
              <p className="" />
            </span>
          </div>
        ))}
    </div>
  );
}
