import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar-custom p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-semibold">City Info</h1>
        <div className="flex space-x-4">
          <a href=".." className=" hover:text-purple-600">
            Home
          </a>
          <a href="/map" className=" hover:text-purple-600">
            Map
          </a>
          <a href="/weather" className=" hover:text-purple-600">
            Forecast
          </a>
        </div>
      </div>
    </nav>
  );
}
