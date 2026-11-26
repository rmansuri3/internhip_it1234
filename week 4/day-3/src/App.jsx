import React from 'react';
import Navbar from './components/Navbar';
import CardGrid from './components/CardGrid';
import ConvertedComponents from './components/ConvertedComponents';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="py-8 space-y-10">
        <CardGrid />
        <ConvertedComponents />
      </main>
    </div>
  );
}
