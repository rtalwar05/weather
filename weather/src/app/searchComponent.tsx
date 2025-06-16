'use client';
import React, { useState, useEffect } from 'react';
import { citySuggestion } from './weatherData';

export default function SearchComponent({
  city,
  setCity,
}: {
  city: string;
  setCity: (city: string, lat?: number, lon?: number) => void;
}) {
  const [input, setInput] = useState(city);
  const [suggestions, setSuggestions] = useState<citySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const MIN_INPUT_LENGTH = 3;

  useEffect(() => {
    if ((input ?? '').length < MIN_INPUT_LENGTH) {
      setSuggestions([]);
      return;
    }
    const controller = new AbortController();
    fetch(`/api/searchComponent?q=${encodeURIComponent(input)}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: citySuggestion[]) => setSuggestions(data || []))
      .catch(() => {});
    return () => controller.abort();
  }, [input]);

  function handleClick(suggestion?: citySuggestion) {
    if (suggestion) {
      const fullCity = `${suggestion.name}, ${suggestion.region || ''}, ${suggestion.country}`;

      setCity(fullCity, suggestion.lat, suggestion.lon);
      setInput(fullCity);
    } else {
      setCity(input);
    }
    setShowSuggestions(false);
  }

  return (
    <div>
      <p className="text-center text-lg mb-2">Enter a city name below to get the weather and map information.</p>

      <div className="flex justify-center">
        <input
          type="text"
          placeholder="City"
          className="border border-gray-300 rounded p-2 w-100 shadow-sm focus:outline-none 
          focus:ring-2 focus:ring-purple-500"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleClick();
            }
          }}
          autoComplete="off"
        />

        {showSuggestions && suggestions.length > 0 && (
          <ul
            className="absolute bg-white border border-gray-300 rounded shadow-lg mt-12 w-1/3
            max-h-60 overflow-y-auto z-10"
          >
            {suggestions.map((s, i) => (
              <li
                key={i}
                className="p-2 hover:bg-gray-100 cursor-pointer hover:underline text-black"
                onClick={() => {
                  setInput(s.name);
                  handleClick(s);
                }}
              >
                {s.name}, {s.region}, {s.country}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
