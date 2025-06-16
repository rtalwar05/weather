import React from 'react';
import CurrentWeather from './currWeather';
import GoogleMapComponent from '../map/googleMapComponent';

export default function HomeComponents({ city }: { city: string }) {
  return (
    <div className="flex flex-col items-center justify-center pt-10">
      <CurrentWeather city={city} />
      <GoogleMapComponent />
    </div>
  );
}
