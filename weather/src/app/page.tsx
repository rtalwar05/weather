'use client';
import Navbar from './components/navBar';
import React, { useState, useRef } from 'react';
import Forecast from './components/weather/forecast';
import SearchComponent from './components/searchComponent';
import GoogleMapComponent from './components/map/googleMapComponent';
import { LoadScript } from '@react-google-maps/api';
import CurrentWeather from './components/home/currWeather';
import SearchHistory from './components/admin/searchHistory';

export default function Home() {
  const [city, setCity] = useState('Hong Kong');
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'forecast' | 'admin'>('home');
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: 22.3964, lng: 114.1095 });
  const [zoom, setZoom] = useState(12);
  const sessionID = useRef(Math.random().toString(36).substring(2, 15));

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
      <div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex flex-col items-center justify-center pt-22">
          {activeTab !== 'admin' && (
            <SearchComponent
              city={city}
              setCity={(cityName, lat, lon) => {
                setCity(cityName);
                if (lat && lon) {
                  setMapCenter({ lat, lng: lon });
                  setZoom(12);
                } else {
                  setZoom(12);
                }
              }}
              sessionID={sessionID.current}
            />
          )}
        </div>
        <div className="m-4 mx-10">
          {activeTab === 'home' && (
            <div className="flex flex-col md:flex-row justify-center items-stretch w-full pt-10">
              <div className="w-full md:w-1/4 flex items-center justify-center mb-6 md:mb-0">
                <CurrentWeather city={city} />
              </div>
              <div className="w-full md:w-3/4 h-full md:pl-10">
                <GoogleMapComponent center={mapCenter} zoom={zoom} width="100%" height="500px" />
              </div>
            </div>
          )}
          {activeTab === 'forecast' && <Forecast city={city} />}
          {activeTab === 'map' && <GoogleMapComponent center={mapCenter} zoom={zoom} width="100%" height="550px" />}
          {activeTab === 'admin' && <SearchHistory sessionID={sessionID.current} />}
        </div>
      </div>
    </LoadScript>
  );
}
