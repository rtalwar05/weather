'use client';
import React, { useState, useEffect } from 'react';
import { citySuggestion } from '../weatherData';
import { debounce } from 'lodash';

export default function SearchComponent({
  city,
  setCity,
  sessionID,
}: {
  city: string;
  setCity: (city: string, lat?: number, lon?: number) => void;
  sessionID: string;
}) {
  const [input, setInput] = useState(city);

  const [suggestions, setSuggestions] = useState<citySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [history, setHistory] = useState<citySuggestion[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchSuggestions = debounce(() => {
      fetch(`/api/searchComponent?q=${encodeURIComponent(input)}`, {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data: citySuggestion[]) => setSuggestions(data || []))
        .catch(() => {});
    }, 200);

    fetchSuggestions();
    return () => {
      controller.abort();
      fetchSuggestions.cancel();
    };
  }, [input]);

  async function addSuggestionToHistory(suggestion: citySuggestion) {
    try {
      await fetch('/api/neon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...suggestion, sessionID: sessionID }),
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred');
    }
  }

  async function fetchHistory() {
    try {
      const res = await fetch(`/api/neon?sessionID=${encodeURIComponent(sessionID)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      setHistory(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '');
      setHistory([]);
    }
  }

  function handleClick(suggestion?: citySuggestion) {
    if (suggestion) {
      const fullCity = `${suggestion.name}, ${suggestion.region || ''}, ${suggestion.country}`;

      setCity(fullCity, suggestion.lat, suggestion.lon);
      setInput(fullCity);
      addSuggestionToHistory(suggestion);
    } else {
      setCity(input);
    }
    setShowSuggestions(false);
  }

  if (error) {
    return <div className="flex flex-col items-center justify-center mt-10">{error}</div>;
  }

  return (
    <div>
      <p className="text-center text-lg mb-2">Enter a city name below to get the weather and map information.</p>

      <div className="flex justify-center">
        <input
          type="text"
          placeholder="City"
          className="border border-gray-300 rounded p-2 w-100 shadow-sm focus:outline-none 
          focus:ring-2 focus:ring-teal-600"
          value={input}
          onFocus={() => {
            fetchHistory();
            setShowHistory(true);
          }}
          onBlur={() => {
            setTimeout(() => setShowHistory(false), 200);
          }}
          onChange={(e) => {
            setInput(e.target.value);
            setShowSuggestions(true);
            setShowHistory(false);
          }}
          autoComplete="off"
        />

        {showHistory && history.length > 0 && (
          <ul
            className="absolute bg-white border border-gray-300 rounded shadow-lg mt-12 w-1/3
            max-h-60 overflow-y-auto z-10"
          >
            {history.map((h, i) => (
              <li
                key={i}
                className="p-2 hover:bg-gray-100 cursor-pointer hover:underline text-black"
                onClick={() => {
                  setInput(h.name);
                  handleClick(h);
                  setShowHistory(false);
                }}
              >
                {h.name}, {h.region}, {h.country}
              </li>
            ))}
          </ul>
        )}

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
