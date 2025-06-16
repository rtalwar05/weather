'use client';
import React from 'react';
import { GoogleMap } from '@react-google-maps/api';
interface MapProps {
  center: { lat: number; lng: number };
  zoom: number;
  width: string;
  height: string;
}
const GoogleMapComponent: React.FC<MapProps> = ({ center, zoom, width, height }) => {
  const containerStyle = {
    width: width,
    height: height,
  };
  return (
    <div className="items-center justify-center flex flex-col pt-2">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom} />
    </div>
  );
};
export default GoogleMapComponent;
