'use client'; 
import axios from "axios";
import React, {useEffect} from "react";

export default function Forecast() {
 // fetch weather data from API 
    const [weatherData, setWeatherData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState <string | null> (null);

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
            } catch (err){ // TODO: see if this works, unsure about the type
                if (err instanceof Error) {
                setError(err.message);
                setLoading(false);
                }
            }
        };
        fetchWeatherData();
    }, []);

    if (loading) {
        return <div className="flex flex-col bg-purple-100"> Weather Loading... </div>;
    }

    return (
        <div className="flex flex-col ">
            <h1 className="text-xl text-purple-600"> 3-day forecast: </h1>
    </div>
    ); 
}


