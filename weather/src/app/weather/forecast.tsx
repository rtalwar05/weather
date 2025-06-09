import React from 'react';
import TodayForecast from './todayForecast';

export default function Forecast() {
  return (
    <div className="container flex-col flex p-4 rounded-lg items-baseline ">
      <TodayForecast />
    </div>
  );
}
