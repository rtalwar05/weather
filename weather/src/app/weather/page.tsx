'use client'; 
import React from "react";
import Navbar from "../Navbar";
import Forecast from "./forecast";

export default function WeatherPage() {

  return (
    <>
    <div className="flex flex-col h-screen bg-purple-100">
    <div className="flex flex-col">
      <Navbar />
    </div>
    <div className="flex flex-col items-center justify-center mt-10">
        <p className="text-purple-600 text-2xl">Weather Forecast</p>
      <Forecast />
      
      </div>

    </div>
    </>
  );
}