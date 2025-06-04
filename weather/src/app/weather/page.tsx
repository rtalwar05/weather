'use client'; 
import React, {useEffect} from "react";
import Navbar from "../Navbar";

export default function WeatherPage() {

    // fetch weather data from API 
    const [weatherData, setWeatherData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState <string | null> (null);

    useEffect(() => {
        const fetchWeatherData = async () => {
            try {
                const response = await fetch("http://api.weatherapi.com/v1/current.json?key=400793717bb74fba8b763003250406&q=London");
                if (!response.ok) {
                    throw new Error("Could not get weather data at this time, please try again later.");
                }
                const data = await response.json();
                setWeatherData(data);
                setLoading(false);
            } catch (err){ // TODO: see if this works, unsure about the type
                if (err instanceof Error) {
                setError(err.message);
                setLoading(false);
                }
            }
        };
        fetchWeatherData();
    }, []);



  return (
    <>
    <div className="flex flex-col">
      <Navbar />
    </div>
    <div className="flex flex-col items-center justify-center h-screen bg-purple-100">
      <h1 className="text-4xl font-bold text-purple-700 mb-4">Weather Forecast</h1>
      <pre>{JSON.stringify(weatherData, null, 1)}</pre>
    </div>
    </>
  );
}