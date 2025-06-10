'use client';
import React, { useState } from 'react';
import Navbar from '../navBar';
import Forecast from './forecast';
import SearchComponent from '../searchComponent';

export default function WeatherPage() {
  const [city, setCity] = useState<string>('');

  return (
    <>
      <div className="flex flex-col h-screen">
        <div className="flex flex-col">
          <Navbar />
        </div>

        <div className="flex flex-col items-center justify-center mt-7">
          <SearchComponent city={city} setCity={setCity} /> {/* TODO: Fix search components to include props */}
        </div>
        <div className="flex flex-col mt-10">
          <Forecast />
        </div>
      </div>
    </>
  );
}
