import React from 'react';
import TodayForecast from './todayForecast';
import FutureForecast from './futureForecast';

export default function Forecast() {
  return (
    <div className="flex">
      <div className="flex flex-col m-4 mt-7">
        <TodayForecast />
      </div>
      <div className="flex flex-col m-4 mt-7">
        <div className="flex flex-col items-center justify-center">
          <FutureForecast />
        </div>
        <div className="flex flex-col items-center justify-center m-4 mt-7">
          <FutureForecast />
        </div>
      </div>
    </div>
  );
}
