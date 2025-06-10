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

  return <div>Forecast</div>;
}
