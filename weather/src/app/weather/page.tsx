'use client';
import React from 'react';
import Navbar from '../navBar';
import Forecast from './forecast';
import SearchComponent from '../searchComponent';

export default function WeatherPage() {
  return (
    <>
<<<<<<< Updated upstream
    <div className="flex flex-col h-screen">
    <div className="flex flex-col">
      <Navbar />
    </div>
    
    <div className="flex flex-col items-center justify-center mt-7">
          <SearchComponent/>  {/* TODO: Fix search components to include props */} 
          </div> 
    <div className="flex flex-col items-center justify-center mt-10">
        <p className="text-2xl">Weather Forecast</p>
      <Forecast />
      
      </div>
=======
      <div className="flex flex-col h-screen">
        <div className="flex flex-col">
          <Navbar />
        </div>
>>>>>>> Stashed changes

        <div className="flex flex-col items-center justify-center mt-7">
          <SearchComponent /> {/* TODO: Fix search components to include props */}
        </div>
        <div className="flex flex-col mt-10">
          <Forecast />
        </div>
      </div>
    </>
  );
}
