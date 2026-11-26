import React, { useState, Suspense } from 'react';
import Timer from './components/Timer';

// Task 3: Lazy load About page with slight artificial delay so Suspense fallback is visible
const About = React.lazy(
  () =>
    new Promise((resolve) => {
      setTimeout(() => resolve(import('./pages/About')), 600);
    })
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Header & Navigation */}
      <header className="bg-gray-900 text-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-blue-400">
              React Performance & Optimization
            </h1>
            <p className="text-xs text-gray-400">
              Open Browser Console (F12) to observe component render logs
            </p>
          </div>

          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'home'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              Timer & Memo Demo
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'about'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              About (Lazy Page)
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6">
        {activeTab === 'home' ? (
          <Timer />
        ) : (
          <Suspense
            fallback={
              <div className="p-8 bg-white rounded-xl shadow text-center">
                <h2 className="text-lg font-semibold text-purple-600 animate-pulse">
                  Loading About Page...
                </h2>
              </div>
            }
          >
            <About />
          </Suspense>
        )}
      </main>
    </div>
  );
}
