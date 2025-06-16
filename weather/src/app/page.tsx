'use client';
import Navbar from './navBar';
import React, { useState } from 'react';
import CurrentWeather from './home/currWeather';
import Forecast from './weather/forecast';
import SearchComponent from './searchComponent';
import GoogleMapComponent from './map/mapPage';
import { LoadScript } from '@react-google-maps/api';

export default function Home() {
  const [city, setCity] = useState('Hong Kong');
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'forecast'>('home');

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
      <div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex flex-col items-center justify-center pt-25">
          <SearchComponent city={city} setCity={setCity} />
        </div>
        <div className="p-4">
          {activeTab === 'home' && <CurrentWeather city={city} />}
          {activeTab === 'forecast' && <Forecast city={city} />}
          {activeTab === 'map' && (
            <GoogleMapComponent
              apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}
              center={{ lat: 22.3964, lng: 114.1095 }}
              zoom={10}
            />
          )}
        </div>
      </div>
    </LoadScript>
  );
}
