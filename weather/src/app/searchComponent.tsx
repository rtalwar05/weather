'use client';
import React from 'react';

export default function SearchComponent( {city, setCity}: {city: string, setCity: (city: string) => void}) {
    const [input, setInput] = React.useState(city);
    

    function handleClick(){
        setCity(input);
    }

    return (
        <div>
      <p className="text-center text-lg ">
       Enter a city name below to get the weather and map information.
      </p>

      <div className="flex justify-center">
        <input
          type="text"
          placeholder="City"
          className="border border-gray-300 rounded p-2 w-1/2 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 "
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown = {(e) => {
                if (e.key === 'Enter') {
                    handleClick();
                }
            }}
        />

        <button className="ml-2 bg-purple-500 text-white rounded p-2 active:bg-purple-700 hover:bg-purple-600 shadow-md"
        onClick={handleClick}> Get Information</button>
      </div>
      </div>

    )
}

