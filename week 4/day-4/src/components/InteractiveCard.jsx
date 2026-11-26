import React, { useState } from 'react';

export default function InteractiveCard() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="max-w-sm w-full p-6 rounded-xl shadow-md bg-white border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-3">
        React Course
      </div>

      <h3 className="text-xl font-semibold text-gray-900">React Training</h3>
      <p className="text-gray-600 mt-2 text-sm">
        Learn React with hands-on examples and real projects.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Enter your email"
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-600 active:scale-95 transition-all duration-300"
        >
          Read More
        </button>
      </form>

      {submitted && (
        <p className="mt-3 text-xs font-medium text-accent">
          ✓ Thanks! Course details sent to your inbox.
        </p>
      )}
    </div>
  );
}
