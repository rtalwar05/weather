'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="navbar-custom p-4 shadow-md ">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        <h1 className="text-3xl">City Info</h1>
        <div className="flex space-x-4">
          <Link href="/" className={`hover:text-purple-600 ${pathname === '/' ? 'text-purple-600' : ''} `}>
            Home
          </Link>
          <Link href="/map" className={`hover:text-purple-600 ${pathname === '/map' ? 'text-purple-600' : ''}`}>
            Map
          </Link>
          <Link href="/weather" className={`hover:text-purple-600 ${pathname === '/weather' ? 'text-purple-600' : ''}`}>
            Forecast
          </Link>
        </div>
      </div>
    </nav>
  );
}
