import Image from 'next/image';
import { WeatherForecastDay } from '../weatherData';
export default function FutureForecast({ day }: { day: WeatherForecastDay }) {
  return (
    <div className="flex flex-col w-full h-full flex-1">
      <div className="flex flex-nowrap justify-center items-center w-full overflow-x-auto flex-1">
        {day.hour
          .filter((hour) => new Date(hour.time).getHours() % 3 === 0 && new Date(hour.time).getHours() < 24)
          .map((hour, hourIndex) => (
            <div key={hourIndex} className="flex flex-col items-center text-center min-w-[80px] max-w-[120px]">
              <p className="text-purple-800 text-sm">{hour.time.split(' ')[1]}</p>
              <Image width={48} height={48} src={`https:${hour.condition.icon}`} alt={hour.condition.text} />
              <p className="text-purple-800 text-sm text-center">{hour.temp_c}°C</p>
              <p className="text-purple-800 text-sm text-center min-h-8 flex items-center justify-center">
                {hour.condition.text.replace(' in area', '')}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
