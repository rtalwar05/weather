'use client';
import Navbar from './navBar';
import React, { useState } from 'react';
import HomeComponents from './home/homeComponents';
import Forecast from './weather/forecast';
import SearchComponent from './searchComponent';
import GoogleMapComponent from './map/googleMapComponent';
import { LoadScript } from '@react-google-maps/api';
import CurrentWeather from './home/currWeather';

export default function Home() {
  const [city, setCity] = useState('Hong Kong');
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'forecast'>('home');
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: 22.3964, lng: 114.1095 });
  const [zoom, setZoom] = useState(12);

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
      <div>
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex flex-col items-center justify-center pt-25">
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
          />
        </div>
        <div className="p-4">
          {activeTab === 'home' && (
            <div className="flex flex-col md:flex-row w-full justify-center items-center pt-6">
              <div className="flex-1/4 flex justify-center items-center">
                <CurrentWeather city={city} />
              </div>
              <div className="flex-3/4 flex justify-center items-center">
                <GoogleMapComponent center={mapCenter} zoom={zoom} width="1000px" height="500px" />
              </div>
            </div>
          )}
          {activeTab === 'forecast' && <Forecast city={city} />}
          {activeTab === 'map' && <GoogleMapComponent center={mapCenter} zoom={zoom} width="1200px" height="550px" />}
        </div>
      </div>
    </LoadScript>
  );
}
