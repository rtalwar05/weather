
import Navbar from "./Navbar";
import React from "react";
import CurrentWeather from "./currWeather";

export default function Home() {
  return (
    <div>
    <div className="flex flex-col">
      <Navbar/>
    </div>

    <div>
      <p className="text-center text-lg p-4 m-2">
       Enter a city name below to get the weather and map information.
      </p>
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Enter city name"
          className="border border-gray-300 rounded p-2 w-1/3"
        />
        <button className="ml-2 bg-purple-500 text-white rounded p-2">Get Information</button>
      </div>
      </div>

      <div className="flex flex-col justify-center m-20 w-160 h-100">
        <CurrentWeather />
        </div>
    </div>

  );
}
