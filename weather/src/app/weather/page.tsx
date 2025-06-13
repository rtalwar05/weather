'use client';
import React, { useState } from 'react';
import Navbar from '../navBar';
import Forecast from './forecast';
import SearchComponent from '../searchComponent';

export default function WeatherPage() {
  const [city, setCity] = useState('Hong Kong');

  return (
    <>
      <div className="flex flex-col w-full pt-20 min-h-screen">
        <div className="max-w-screen-xl ">
          <Navbar />
        </div>
        <div className="flex flex-col justify-center mb-4">
          <SearchComponent city={city} setCity={setCity} />
          <p className="text-md text-center text-purple-100"> Showing weather in: {city} </p>
        </div>
        <div className="p-4 flex-1">
          <Forecast city={city} />
        </div>
      </div>
    </>
  );
}
