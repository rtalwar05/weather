import React from 'react';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { WeatherData, WeatherForecastDay } from '../weatherData';

export default function TodayForecast({ city }: { city: string }) {
  const [forecast, setForecast] = useState<WeatherForecastDay[]>();
  const [currWeather, setCurrentWeather] = useState<WeatherData>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await fetch(`/api/forecast?city=${encodeURIComponent(city)}`);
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
  }, [city]);

  useEffect(() => {
    const fetchCurrentWeather = async () => {
      try {
        const response = await fetch(`/api/currWeather?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setCurrentWeather(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      }
    };
    fetchCurrentWeather();
  }, [city]);

  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <div className="flex flex-col bg-purple-100 p-3 rounded-lg shadow-md w-full h-full">
      <h1 className="text-2xl font-bold text-center text-purple-800 mb-1">Today&apos;s Weather Forecast</h1>
      {loading && <div className="flex flex-col flex-1 justify-center items-center">Weather Loading...</div>}
      {error && <div className="flex flex-col flex-1 justify-center items-center">Error: {error}</div>}
      {forecast && forecast[0] && (
        <div className="flex flex-col flex-1 text-purple-800 justify-center items-center">
          <div>
            <p className="text-center text-lg">{currWeather?.current.last_updated}</p>
            <p className="text-purple-800 text-center text-lg">{forecast[0].day.condition.text}</p>
          </div>
          <span className="flex flex-row justify-center items-center w-full text-center mt-4">
            <span className="flex flex-col items-center">
              <Image
                width={160}
                height={160}
                src={`https:${forecast[0].day.condition.icon}`}
                alt={forecast[0].day.condition.text}
              />
            </span>
            <span className="flex flex-col text-left mt-2">
              <p className="text-purple-800 text-4xl">
                {currWeather?.current.temp_c} °C
                <span className="text-purple-800 text-sm"> | {currWeather?.current.temp_f} °F </span>
              </p>
              <span className="text-sm">
                Min: {forecast[0].day.mintemp_c}°C | Max: {forecast[0].day.maxtemp_c}°C
              </span>
              <p className="text-purple-800 text-md">Feels Like: {currWeather?.current.feelslike_c}</p>
              <p className="text-purple-800 text-md">Humidity: {forecast[0].day.avghumidity}%</p>
              <p className="text-purple-800 text-md">Wind: {forecast[0].day.maxwind_kph} kph</p>
              <p className="text-purple-800 text-md">Precipitation: {forecast[0].day.totalprecip_mm} mm</p>
            </span>
          </span>
          <div className="flex flex-nowrap justify-center items-center mt-10 overflow-x-auto w-full">
            {forecast[0].hour
              .filter((hour) => {
                const hourOfDay = new Date(hour.time).getHours();
                return hourOfDay % 3 === 0 && hourOfDay !== 0 && hourOfDay < 24;
              })
              .map((hour, hourIndex) => (
                <div key={hourIndex} className="flex flex-col items-center text-center min-w-[80px] max-w-[120px]">
                  <p className="text-purple-800 text-sm">{hour.time.split(' ')[1]}</p>
                  <Image width={48} height={48} src={`https:${hour.condition.icon}`} alt={hour.condition.text} />
                  <p className="text-purple-800 text-sm text-center">{hour.temp_c}°C</p>
                  <p className="text-purple-800 text-sm text-center min-h-8 flex items-center justify-center">
                    {hour.condition.text}
                  </p>
                </div>
              ))}
          </div>
          <div className="flex items-center justify-center mt-6 gap-x-10">
            <p className="text-purple-800 text-sm">Sunrise: {forecast[0].astro.sunrise}</p>
            <p className="text-purple-800 text-sm">Sunset: {forecast[0].astro.sunset}</p>
          </div>
        </div>
      )}
    </div>
  );
}
