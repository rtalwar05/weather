'use client';
import Navbar from './navBar';
import React, { useState } from 'react';
import CurrentWeather from './currWeather';
import SearchComponent from './searchComponent';

export default function Home() {
  const [city, setCity] = useState('Hong Kong');

  return (
    <div>
      <div className="flex flex-col">
        <Navbar />
      </div>
      <div className="flex flex-col items-center justify-center mt-4">
        <SearchComponent city={city} setCity={setCity} />
      </div>

      <div className="flex flex-col justify-center m-20 w-160 h-100">
        <CurrentWeather city={city} />
      </div>
    </div>
  );
}
