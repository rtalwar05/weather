'use client';
import Navbar from './navBar';
import React, { useState } from 'react';
import CurrentWeather from './home/currWeather';
import Forecast from './weather/forecast';
import SearchComponent from './searchComponent';

export default function Home() {
  const [city, setCity] = useState('Hong Kong');
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'forecast'>('home');

  return (
    <div>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex flex-col items-center justify-center pt-25">
        <SearchComponent city={city} setCity={setCity} />
      </div>
      <div className="p-4">
        {activeTab === 'home' && <CurrentWeather city={city} />}
        {activeTab === 'forecast' && <Forecast city={city} />}
        {activeTab === 'map' && <div>Map Component</div>}
      </div>
    </div>
  );
}
