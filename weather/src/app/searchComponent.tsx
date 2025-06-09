'use client';
import React from 'react';
import { citySuggestion } from './weatherData';

export default function SearchComponent({ city, setCity }: { city: string; setCity: (city: string) => void }) {
  const [input, setInput] = React.useState(city);
  const [suggestions, setSuggestions] = React.useState<citySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  React.useEffect(() => {
    if ((input ?? '').length < 3) {
      //must have at least 3 characters to search
      setSuggestions([]);
      return;
    }
    const controller = new AbortController();
    fetch(`https://api.weatherapi.com/v1/search.json?key=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&q=${input}`, {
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

      setCity(fullCity);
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
          className="border border-gray-300 rounded p-2 w-1/2 shadow-sm focus:outline-none 
          focus:ring-2 focus:ring-purple-500 "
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
            max-h-60 overflow-y-auto"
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
                {' '}
                {s.name}, {s.region}, {s.country}{' '}
              </li>
            ))}
          </ul>
        )}

        <button
          className="ml-2 bg-purple-500 text-white rounded p-2 active:bg-purple-700 hover:bg-purple-600 shadow-md"
          onClick={() => handleClick()}
        >
          {' '}
          Get Information
        </button>
      </div>
    </div>
  );
}
