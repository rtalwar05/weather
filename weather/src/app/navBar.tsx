'use client';
import React from 'react';

interface NavbarProps {
  activeTab: 'home' | 'map' | 'forecast';
  setActiveTab: (tab: 'home' | 'map' | 'forecast') => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="navbar-custom p-4 shadow-md ">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        <h1 className="text-3xl">City Info</h1>
        <div className="flex space-x-4">
          <button
            className={`hover:text-purple-600 ${activeTab === 'home' ? 'text-purple-600' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button
            className={`hover:text-purple-600 ${activeTab === 'map' ? 'text-purple-600' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
          <button
            className={`hover:text-purple-600 ${activeTab === 'forecast' ? 'text-purple-600' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            Forecast
          </button>
        </div>
      </div>
    </nav>
  );
}
