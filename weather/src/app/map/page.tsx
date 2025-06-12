import React from 'react';
import Navbar from '../navBar';
import GoogleMapComponent from './gMap';

export default function MapPage() {
  return (
    <>
      <div className="flex flex-col">
        <Navbar />
      </div>

      <div className="flex flex-col items-center justify-center m-7 p-4">
        <GoogleMapComponent
          apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}
          center={{ lat: 22.3964, lng: 114.1095 }}
          zoom={10}
        />
      </div>
    </>
  );
}
