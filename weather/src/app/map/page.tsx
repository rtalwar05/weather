import React from "react";
import Navbar from "../Navbar";

export default function MapPage() {
  return (
    <>
     <div className="flex flex-col"> 
        <Navbar/> </div>
        
    <div className="flex flex-col items-center justify-center h-screen bg-purple-100">
      <h1 className="text-4xl font-bold text-purple-700 mb-4">Google Maps</h1>
      <p className="text-lg text-purple-600">Map data will be displayed here</p>
    </div>
    </>
  );
}