'use client';
import React from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

interface MapProps {
  apiKey: string;
  center: { lat: number; lng: number };
  zoom: number;
}

const GoogleMapComponent: React.FC<MapProps> = ({ apiKey, center, zoom }) => {
  const containerStyle = {
    width: '100%',
    height: '400px',
  };

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom} />
    </LoadScript>
  );
};

export default GoogleMapComponent;
