import React from 'react';

export default function Navbar() {
    return (
        <nav className="bg-purple-300 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-3xl font-semibold text-purple-800">City Info</h1>
            <div className="flex space-x-4">
            <a href=".." className="text-purple-800 hover:text-purple-600">Home</a>
            <a href="/map" className="text-purple-800 hover:text-purple-600">Map</a>
            <a href="/weather" className="text-purple-800 hover:text-purple-600">Forecast</a>
            </div>
        </div>
        </nav>
    );
    }