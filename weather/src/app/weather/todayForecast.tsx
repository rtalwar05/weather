import React from 'react';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { WeatherData, WeatherForecastDay } from '../weatherData';

export default function TodayForecast({ city }: { city: string }) {
  const [forecast, setForecast] = useState<WeatherForecastDay[]>();
  const [currWeather, setCurrentWeather] = useState<WeatherData>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=1`;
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
  }, [city, apiKey]);

  useEffect(() => {
    const fetchCurrentWeather = async () => {
      try {
        const response = await fetch(
          `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`,
        );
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
  }, [city, apiKey]);

  if (loading) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Weather Loading... </div>;
  }
  if (error) {
    return <div className="flex flex-col bg-purple-100 text-purple-800"> Error: {error} </div>;
  }

  return (
    <div className="container flex-col flex bg-purple-100 p-4 rounded-lg items-center shadow-md w-155 h-135 ">
      <h1 className="text-2xl font-bold text-purple-800 mb-1">Today&apos;s Weather Forecast</h1>
      {loading && <div className="flex flex-col ">Weather Loading...</div>}
      {error && <div className="flex flex-col">Error: {error}</div>}
      {forecast &&
        forecast.map((day, index) => (
          <div key={index} className="text-purple-800 justify-center items-center mb-4">
            <div>
              <p className="text-center text-lg">{currWeather?.current.last_updated} </p>
              <p className="text-purple-800 text-center text-lg">{day.day.condition.text}</p>
            </div>
            <span className="flex flex-row justify-center items-center w-full text-center mt-4">
              <span className="flex flex-col items-center">
                <Image width={160} height={160} src={`https:${day.day.condition.icon}`} alt={day.day.condition.text} />
              </span>
              <span className="flex flex-col text-left mt-2">
                <p className="text-purple-800 text-4xl ">
                  {currWeather?.current.temp_c} °C
                  <span className="text-purple-800 text-sm"> | {currWeather?.current.temp_f} °F </span>
                </p>
                <span className="text-sm">
                  Min: {day.day.mintemp_c}°C | Max: {day.day.maxtemp_c}°C
                </span>
                <p className="text-purple-800 text-md">Feels Like: {currWeather?.current.feelslike_c}</p>
                <p className="text-purple-800 text-md">Humidity: {day.day.avghumidity}%</p>
                <p className="text-purple-800 text-md">Wind: {day.day.maxwind_kph} kph</p>
                <p className="text-purple-800 text-md">Precipitation: {day.day.totalprecip_mm} mm</p>
              </span>
            </span>
            <div className="flex flex-nowrap justify-center items-center mt-10">
              {day.hour
                .filter((hour) => {
                  const hourOfDay = new Date(hour.time).getHours();
                  return hourOfDay % 3 === 0 && hourOfDay !== 0 && hourOfDay < 24;
                })
                .map((hour, hourIndex) => (
                  <div key={hourIndex} className="flex flex-col items-center text-center w-21">
                    <p className="text-purple-800 text-sm">{hour.time.split(' ')[1]}</p>
                    <Image width={48} height={48} src={`https:${hour.condition.icon}`} alt={hour.condition.text} />
                    <p className="text-purple-800 text-sm text-center">{hour.temp_c}°C</p>
                    <p className="text-purple-800 text-sm text-center min-h-8 flex items-center justify-center">
                      {hour.condition.text}
                    </p>
                  </div>
                ))}
            </div>
            <div className="flex items-center justify-center m-4 mt-8">
              <p className="text-purple-800 text-sm mr-40">Sunrise: {day.astro.sunrise} </p>
              <p className="text-purple-800 text-sm"> Sunset: {day.astro.sunset}</p>
            </div>
          </div>
        ))}
    </div>
  );
}
