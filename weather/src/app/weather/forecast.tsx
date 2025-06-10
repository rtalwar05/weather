import React from 'react';
import TodayForecast from './todayForecast';
import FutureForecast from './futureForecast';
import axios from 'axios';
import { useEffect } from 'react';
import { WeatherForecastDay } from '../weatherData';

export default function Forecast() {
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
            days: 3, // Fetching 3 days of forecast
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
  });

  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <div className="flex">
      <div className="flex flex-col m-2 mt-7">
        <TodayForecast />
      </div>
      <div className="flex flex-col m-4 mt-7">
        <div className="flex flex-col bg-purple-200 p-4 rounded-lg shadow-md w-170 h-59">
          <div className="flex align-center justify-between">
            <p className="text-2xl font-bold text-purple-800 mb-1 text-left"> Tomorrow:</p>
            <p className="text-purple-800 text-sm mb-2 text-right mt-2">
              {forecast && forecast[1] && forecast[1].date}
            </p>
          </div>
          {forecast && forecast[1] && <FutureForecast day={forecast[1]} />}
        </div>
        <div className="flex flex-col mt-7 bg-purple-200 p-4 rounded-lg shadow-md w-170 h-59">
          <div className="flex align-center justify-between">
            <p className="text-2xl font-bold text-purple-800 mb-1 text-left"> Day After:</p>
            <p className="text-purple-800 text-sm mb-2 text-right mt-2">
              {forecast && forecast[2] && forecast[2].date}
            </p>
          </div>
          {forecast && forecast[2] && <FutureForecast day={forecast[2]} />}
        </div>
      </div>
    </div>
  );
}
