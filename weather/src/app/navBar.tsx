import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar-custom p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-semibold">City Info</h1>
        <div className="flex space-x-4">
          <Link href=".." className="hover:text-purple-600">
            Home
          </Link>
          <Link href="/map" className="hover:text-purple-600">
            Map
          </Link>
          <Link href="/weather" className="hover:text-purple-600">
            Forecast
          </Link>
        </div>
      </div>
    </nav>
  );
}
