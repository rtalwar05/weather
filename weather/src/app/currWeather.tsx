"use client"; 

import React, { useEffect } from "react";
import axios from "axios";
import { WeatherData } from "./weatherData"; // Assuming you have a WeatherData type defined


export default function CurrentWeather({city}: {city: string})
{
    
    const [weatherData, setWeatherData] = React.useState<WeatherData | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    useEffect(() => {
        const fetchWeatherData = async () => {
            try{
                const response = await axios.get("http://api.weatherapi.com/v1/current.json", {
                    params: {
                        key: process.env.NEXT_PUBLIC_WEATHER_API_KEY,
                        q: city, 
                    },
                });
                setWeatherData(response.data);
                setLoading(false);
            }catch (err){
                if (err instanceof Error) {
                    setError(err.message); 
                    setLoading(false); 
                    return <div className="flex flex-col bg-purple-100"> Error: {error} </div>;
                }
            }
            
        }; 
        fetchWeatherData();
    }, [city]);
    
    if (loading) {
        return <div className="flex flex-col bg-purple-100"> Weather Loading... </div>;
    }

    return (
        <div className="container flex flex-col bg-purple-100 p-3 rounded-lg items-center w-1/2 pb-5 shadow-md">
            <p className="text-purple-800 text-lg">Current Weather</p>
            {weatherData && (
                <div className="flex flex-col items-center ">
                    <p className="text-purple-800 text-md ">{weatherData.location.name} </p>
                    <p className="text-purple-800 text-sm">{weatherData.location.region}, {weatherData.location.country} </p> {/*TODO:  maybe fix the comma if no region*/}
                    <p className="text-purple-800 text-sm"> Local Time: {weatherData.location.localtime}</p>
                    <img className="w-40 h-40" src={weatherData.current.condition.icon} alt={weatherData.current.condition.text} />
                    
                    <p className="text-purple-800 text-4xl "> {weatherData.current.temp_c} °C 
                        <span className="text-purple-800 text-sm"> |      {weatherData.current.temp_f} °F </span>
                    </p>
                    <p className="text-purple-800 text-lg pb-2"> {weatherData.current.condition.text}</p>
                    <p className="text-purple-800 text-lg">Humidity: {weatherData.current.humidity}%</p>
                    <p className="text-purple-800 text-lg">Wind: {weatherData.current.wind_kph} kph</p>
                    <p className = "text-purple-800 text-lg" >Feels Like: {weatherData.current.feelslike_c} °C </p>
                    <p className = "text-purple-800 text-lg" >UV: {weatherData.current.uv}</p>
                    <a className="text-purple-800 text-md underline pt-4" href="/weather">See Full Forecast</a>
                    <p className = "text-purple-800 text-sm " >Last Updated: {weatherData.current.last_updated} </p>
                    
                    
                </div>
            )}

            </div>

    ); 
}