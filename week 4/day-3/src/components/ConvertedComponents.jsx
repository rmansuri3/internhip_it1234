import React from 'react';

export default function ConvertedComponents() {
  const features = [
    'Utility-first CSS workflow',
    'Mobile-first responsive breakpoints',
    'Built-in hover and focus states',
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 rounded-xl shadow-sm space-y-6">
      {/* Converted Buttons */}
      <div className="flex flex-wrap gap-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
          Primary Button
        </button>
        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
          Secondary Button
        </button>
      </div>

      {/* Converted List */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Key Features</h3>
        <ul className="divide-y divide-gray-200 border border-gray-200 rounded-lg bg-white">
          {features.map((item, index) => (
            <li
              key={index}
              className="px-4 py-3 text-gray-700 hover:bg-blue-50 transition flex items-center justify-between"
            >
              <span>{item}</span>
              <span className="text-blue-600 text-sm font-semibold">✓</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Converted Footer */}
      <footer className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2026 MySite. All rights reserved.</p>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <a href="#privacy" className="hover:text-gray-800">Privacy</a>
          <a href="#terms" className="hover:text-gray-800">Terms</a>
        </div>
      </footer>
    </div>
  );
}
