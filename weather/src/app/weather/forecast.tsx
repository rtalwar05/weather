import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { WeatherForecastDay } from '../weatherData';
import Image from 'next/image';

export default function TodayForecast() {
  const [forecast, setForecast] = useState<WeatherForecastDay[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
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
  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <div className="container flex-col flex bg-purple-100 p-4 rounded-lg shadow-md items-center w-120">
      <h1 className="text-2xl font-bold text-purple-800 mb-1">Today&apos;s Weather Forecast</h1>
      {loading && <div className="flex flex-col ">Weather Loading...</div>}
      {error && <div className="flex flex-col">Error: {error}</div>}
      {forecast &&
        forecast.map((day, index) => (
          <div key={index} className="flex flex-col text-purple-800 items-center mb-4">
            <h2 className="text-l font-bold">{day.date}</h2>
            <Image
              width={160}
              height={160}
              className="w-24 h-24"
              src={`https:${day.day.condition.icon}`}
              alt={day.day.condition.text}
            />
            <p className="text-purple-800 text-lg">{day.day.condition.text}</p>
            <p className="text-purple-800 text-4xl ">
              {day.day.avgtemp_c} °C
              <span className="text-purple-800 text-sm"> |{day.day.avgtemp_f} °F </span>
            </p>
            <span>
              Max: {day.day.maxtemp_c}°C | Min: {day.day.mintemp_c} °C
            </span>
            <p className="text-purple-800 text-lg">Humidity: {day.day.avghumidity}%</p>
            <p className="text-purple-800 text-lg">Wind: {day.day.maxwind_kph} kph</p>
          </div>
        ))}
    </div>
  );
}
