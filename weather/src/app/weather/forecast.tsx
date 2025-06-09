<<<<<<< Updated upstream
'use client'; 
import axios from "axios";
import React, {useEffect} from "react";
=======
'use client';
import axios from 'axios';
import React, { useEffect } from 'react';
import TodayForecast from './todayForecast';
>>>>>>> Stashed changes

export default function Forecast() {
  // fetch weather data from API
  const [weatherData, setWeatherData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

<<<<<<< Updated upstream
    useEffect(() => {
        const fetchWeatherData = async () => {
            try {
                const response = await axios.get("http://api.weatherapi.com/v1/forecast.json", 
                    {
                        params: {
                            key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
                            q: "Hong Kong", 
                            days: 3, 
                        },
                    }
                );
                setWeatherData(response.data);
                setLoading(false);
            } catch (err){ 
                if (err instanceof Error) {
                setError(err.message);
                setLoading(false);
                }
            }
        };
        fetchWeatherData();
    }, []);

    if (loading) {
        return <div className="flex flex-col"> Weather Loading... </div>;
    }

    return (
        <div className="flex flex-col ">
            <h1 className="text-x "> 3-day forecast: </h1>
=======
  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const response = await axios.get('http://api.weatherapi.com/v1/forecast.json', {
          params: {
            key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
            q: 'Hong Kong',
            days: 3,
          },
        });
        setWeatherData(response.data);
        setLoading(false);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
          setLoading(false);
        }
      }
    };
    fetchWeatherData();
  }, []);

  if (loading) {
    return <div className="flex flex-row"> Weather Loading... </div>;
  }

  return (
    <div className=" flex flex-col items-baseline justify-center mt-4">
      <div className=" flex flex-col items-baseline ml-10">
        {' '}
        <TodayForecast />
      </div>
>>>>>>> Stashed changes
    </div>
  );
}
