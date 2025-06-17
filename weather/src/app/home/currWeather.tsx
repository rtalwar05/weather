'use client';
import React, { useEffect, useState } from 'react';
import { WeatherData } from '../weatherData';
import Image from 'next/image';

export default function CurrentWeather({ city }: { city: string }) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const response = await fetch(`/api/currWeather?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setWeatherData(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setLoading(false);
      }
    };
    fetchWeatherData();
  }, [city]);

  if (loading) {
    return <div className="flex flex-col bg-lime-100 text-purple-800">Weather Loading...</div>;
  }
  if (error) {
    return <div className="flex flex-col bg-lime-100 text-purple-800">Error: {error}</div>;
  }

  return (
    <div className="curr-weather-custom container flex flex-col p-3 rounded-lg items-center justify-center shadow-md">
      <p className="text-lg">Current Weather</p>
      {weatherData && (
        <div className="flex flex-col items-center ">
          <p className="text-md ">{weatherData.location.name} </p>
          <p className="text-sm">
            {weatherData.location.region}, {weatherData.location.country}
          </p>
          <p className="text-sm"> Local Time: {weatherData.location.localtime}</p>
          <Image
            width={160}
            height={160}
            src={`https:${weatherData.current.condition.icon}`}
            alt={weatherData.current.condition.text}
          />
          <p className="text-4xl">
            {weatherData.current.temp_c} °C
            <span className="text-sm"> | {weatherData.current.temp_f} °F </span>
          </p>
          <p className="text-md">Humidity: {weatherData.current.humidity}%</p>
          <p className="text-md">Wind: {weatherData.current.wind_kph} kph</p>
          <p className="text-md">Feels Like: {weatherData.current.feelslike_c} °C </p>
          <p className="text-md">UV: {weatherData.current.uv}</p>
          <p className="text-sm py-5">Last Updated: {weatherData.current.last_updated} </p>
        </div>
      )}
    </div>
  );
}
