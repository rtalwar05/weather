import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { WeatherForecastDay } from '../weatherData';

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
  return <div>{forecast && forecast[1].astro.moonrise}</div>;
  // TEMPORARY CODE. CURRENTLY WORKING ON IN A DIFFERENT BRANCH
}
