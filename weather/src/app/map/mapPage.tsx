'use client';
import React from 'react';
import { GoogleMap } from '@react-google-maps/api';
interface MapProps {
  apiKey: string;
  center: { lat: number; lng: number };
  zoom: number;
}
const GoogleMapComponent: React.FC<MapProps> = ({ center, zoom }) => {
  const containerStyle = {
    width: '1200px',
    height: '550px',
  };
  return (
    <div className="items-center justify-center flex flex-col pt-2">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom} />
    </div>
  );
};
export default GoogleMapComponent;
