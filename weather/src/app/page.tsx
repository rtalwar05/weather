
import Navbar from "./navbar";
import React from "react";
import CurrentWeather from "./currWeather";
import SearchComponent from "./searchComponent";

export default function Home() {
  return (
    <div>
    <div className="flex flex-col">
      <Navbar/>
    </div>
    <div className="flex flex-col items-center justify-center mt-7">
      <SearchComponent />
    </div>


      <div className="flex flex-col justify-center m-20 w-160 h-100">
        <CurrentWeather />
        </div>
    </div>

  );
}
