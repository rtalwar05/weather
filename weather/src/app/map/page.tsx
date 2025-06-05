import React from "react";
import Navbar from "../navbar";
import SearchComponent from "../searchComponent";

export default function MapPage() {
  return (
    <>
     <div className="flex flex-col"> 
        <Navbar/> </div>

        <div className="flex flex-col items-center justify-center mt-7">
                  <SearchComponent />
                </div>
  
    </>
  );
}