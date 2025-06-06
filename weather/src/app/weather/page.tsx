'use client'; 
import React from "react";
import Navbar from "../navBar";
import Forecast from "./forecast";
import SearchComponent from "../searchComponent";

export default function WeatherPage() {

  return (
    <>
    <div className="flex flex-col h-screen bg-white">
    <div className="flex flex-col">
      <Navbar />
    </div>
    
    <div className="flex flex-col items-center justify-center mt-7">
          <SearchComponent/>  {/* TODO: Fix search components to include props */} 
          </div> 
    <div className="flex flex-col items-center justify-center mt-10">
        <p className="text-purple-600 text-2xl">Weather Forecast</p>
      <Forecast />
      
      </div>

    </div>
    </>
  );
}