import React from 'react';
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
        const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
        const url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=Hong%20Kong&days=1`;
        const response = await fetch(url);
        const data = await response.json();
        setForecast(data.forecast.forecastday);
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

  return <p> Hi!</p>;
}
