'use client';
import React, { useState } from 'react';
import Navbar from '../navBar';
import Forecast from './forecast';
import SearchComponent from '../searchComponent';

export default function WeatherPage() {
  const [city, setCity] = useState('Hong Kong');

  return (
    <>
      <div className="flex flex-col h-screen">
        <div className="flex flex-col">
          <Navbar />
        </div>

        <div className="flex flex-col items-center justify-center mt-7">
          <SearchComponent city={city} setCity={setCity} />
          <p className="text-md text-center text-purple-100 mt-3"> Showing weather in: {city} </p>
        </div>
        <div className="w-full">
          <div className="w-full max-w-screen-xl mx-auto">
            <Forecast city={city} />
          </div>
        </div>
      </div>
    </>
  );
}
