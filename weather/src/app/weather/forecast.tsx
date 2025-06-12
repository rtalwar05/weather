import React from 'react';
import TodayForecast from './todayForecast';
import FutureForecast from './futureForecast';
import { useEffect, useState } from 'react';
import { WeatherForecastDay } from '../weatherData';

export default function Forecast({ city }: { city: string }) {
  const [forecast, setForecast] = useState<WeatherForecastDay[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const APIkey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const url = `http://api.weatherapi.com/v1/forecast.json?key=${APIkey}&q=${city}&days=3`;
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
  }, [city, APIkey]);

  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <div className="flex">
      <div className="flex flex-col m-2 mt-7">
        <TodayForecast city={city} />
      </div>
      <div className="flex flex-col m-4 mt-7 items-center justify-center">
        <div className="flex flex-col bg-purple-200 p-4 rounded-lg shadow-md w-170 h-64">
          <div className="flex align-center justify-between">
            <p className="text-xl font-bold text-purple-800 mb-0.5 text-left"> Tomorrow:</p>
            <p className="text-purple-800 text-sm mb-2 text-right mt-2 justify-center">
              {forecast && forecast[1] && forecast[1].date}
            </p>
          </div>
          <div className="flex justify-center pt-4">
            {forecast && forecast[1] && <FutureForecast day={forecast[1]} />}
          </div>
        </div>
        <div className="flex flex-col mt-7 bg-purple-200 p-4 rounded-lg shadow-md w-170 h-64">
          <div className="flex align-center justify-between">
            <p className="text-xl font-bold text-purple-800 mb-0.5 text-left"> Day After:</p>
            <p className="text-purple-800 text-sm mb-2 text-right mt-2 items-center justify-center">
              {forecast && forecast[2] && forecast[2].date}
            </p>
          </div>
          <div className="flex justify-center pt-4">
            {forecast && forecast[2] && <FutureForecast day={forecast[2]} />}
          </div>
        </div>
      </div>
    </div>
  );
}
