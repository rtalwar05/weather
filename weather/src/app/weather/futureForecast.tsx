/* eslint-disable @next/next/no-img-element */
import { WeatherForecastDay } from '../weatherData';
export default function FutureForecast({ day }: { day: WeatherForecastDay }) {
  return (
    <div className="container flex flex-col">
      <div className="flex justify-center">
        {day.hour
          .filter((hour) => new Date(hour.time).getHours() % 3 === 0 && new Date(hour.time).getHours() < 24)
          .map((hour, hourIndex) => (
            <div key={hourIndex} className="flex flex-col items-center text-center m-1 w-24">
              <p className="text-purple-800 text-sm">{hour.time.split(' ')[1]}</p>
              <img className="w-12 h-12 object-contain" src={hour.condition.icon} alt={hour.condition.text} />
              <p className="text-purple-800 text-sm text-center">{hour.temp_c}°C</p>
              <p className="text-purple-800 text-sm text-center min-h-8 flex items-center justify-center">
                {hour.condition.text}
              </p>
            </div>
          ))}
      </div>
      <div className="flex items-center justify-center mt-2">
        <p className="text-purple-800 text-sm mr-40">Sunrise: {day.astro.sunrise} </p>
        <p className="text-purple-800 text-sm"> Sunset: {day.astro.sunset}</p>
      </div>
    </div>
  );
}
