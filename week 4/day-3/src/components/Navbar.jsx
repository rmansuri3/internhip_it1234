import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-xl font-bold tracking-wide text-blue-400">
          MySite
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-400 transition">About</a>
          </li>
          <li>
            <a href="#services" className="hover:text-blue-400 transition">Services</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </li>
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <span className="text-xl font-bold">✕</span>
          ) : (
            <span className="text-xl font-bold">☰</span>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-gray-800 border-t border-gray-700">
          <li>
            <a href="#home" className="block py-2 px-3 rounded hover:bg-gray-700">Home</a>
          </li>
          <li>
            <a href="#about" className="block py-2 px-3 rounded hover:bg-gray-700">About</a>
          </li>
          <li>
            <a href="#services" className="block py-2 px-3 rounded hover:bg-gray-700">Services</a>
          </li>
          <li>
            <a href="#contact" className="block py-2 px-3 rounded hover:bg-gray-700">Contact</a>
          </li>
        </ul>
      )}
    </nav>
  );
}
