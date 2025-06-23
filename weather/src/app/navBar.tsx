'use client';
import React from 'react';

interface NavbarProps {
  activeTab: 'home' | 'map' | 'forecast' | 'admin';
  setActiveTab: (tab: 'home' | 'map' | 'forecast' | 'admin') => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="navbar-custom p-4 shadow-md ">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        <h1 className="text-3xl font-coiny text-teal-100 m-1">The Weather</h1>
        <div className="flex space-x-4">
          <button
            className={`hover:text-teal-700 ${activeTab === 'home' ? 'text-teal-700' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button
            className={`hover:text-teal-700 ${activeTab === 'map' ? 'text-teal-700' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
          <button
            className={`hover:text-teal-700  ${activeTab === 'forecast' ? 'text-teal-700' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            Forecast
          </button>
          <button
            className={`hover:text-teal-700 ${activeTab === 'admin' ? 'text-teal-700' : ''}`}
            onClick={() => setActiveTab('admin')}
          >
            Admin
          </button>
        </div>
      </div>
    </nav>
  );
}
