import React from 'react';
import InteractiveCard from './components/InteractiveCard';

export default function App() {
  return (
    <div className="bg-background min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Task 2: Custom Color Palette & Reusable @apply Utilities */}
        <header className="p-6 bg-white rounded-xl shadow-md border-l-4 border-primary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-primary text-3xl font-bold">Welcome</h1>
            <p className="text-gray-600 text-sm mt-1">
              Advanced Tailwind CSS custom theme, reusable utilities, and interactive components.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="btn-secondary">Explore</button>
            <button className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 active:scale-95 transition-all duration-300">
              Enroll Now
            </button>
          </div>
        </header>

        {/* Task 1: Interactive Card + Button + Input */}
        <main className="flex justify-center">
          <InteractiveCard />
        </main>
      </div>
    </div>
  );
}
