import React from 'react';
import TodayForecast from './todayForecast';
import FutureForecast from './futureForecast';
import { useEffect, useState } from 'react';
import { WeatherForecastDay } from '../weatherData';

export default function Forecast({ city }: { city: string }) {
  const [forecast, setForecast] = useState<WeatherForecastDay[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await fetch(`/api/forecast?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setForecast(data.forecast?.forecastday);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setLoading(false);
      }
    };
    fetchForecast();
  }, [city]);

  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <>
      <p className="text-md text-center text-purple-100"> Showing weather in: {city} </p>
      <div className="flex flex-col md:flex-row gap-6 w-full justify-center items-stretch p-4 pt-7 h-full">
        <div className="flex flex-col flex-1 h-full">
          <TodayForecast city={city} />
        </div>
        <div className="flex flex-col flex-1 gap-6 h-full">
          <div className="flex flex-col bg-purple-200 p-4 rounded-lg shadow-md w-full flex-1">
            <div className="flex items-center justify-between">
              <p className="text-xl font-bold text-purple-800 mb-0.5 text-left"> Tomorrow:</p>
              <p className="text-purple-800 text-sm mb-2 text-right mt-2"> {forecast?.[1]?.date} </p>
            </div>
            {forecast?.[1] && <FutureForecast day={forecast[1]} />}
          </div>
          <div className="flex flex-col bg-purple-200 p-4 rounded-lg shadow-md w-full flex-1">
            <div className="flex items-center justify-between">
              <p className="text-xl font-bold text-purple-800 mb-0.5 text-left"> Day After:</p>
              <p className="text-purple-800 text-sm mb-2 text-right mt-2"> {forecast?.[2]?.date} </p>
            </div>
            {forecast?.[2] && <FutureForecast day={forecast[2]} />}
          </div>
        </div>
      </div>
    </>
  );
}
