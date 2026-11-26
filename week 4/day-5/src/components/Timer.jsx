import React, { useState, useEffect, useCallback, useMemo } from 'react';
import MemoChild from './MemoChild';
import UnoptimizedChild from './UnoptimizedChild';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [score, setScore] = useState(100);

  console.log(`[Parent] Timer rendered at ${seconds}s`);

  // Task 1: Timer updating every 1 second
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // useCallback prevents creating a new function reference on every Timer tick
  const handleIncrementScore = useCallback(() => {
    setScore((prev) => prev + 10);
  }, []);

  // useMemo caches derived value until score changes
  const rank = useMemo(() => {
    if (score >= 150) return 'Pro Optimizer';
    if (score >= 120) return 'Intermediate';
    return 'Starter';
  }, [score]);

  return (
    <section className="space-y-6">
      <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Task 1 & 2 — Parent State vs Child Memoization
          </span>
          <h2 className="text-2xl font-bold text-gray-900 mt-1">
            Live Timer: <span className="text-blue-600 font-mono">{seconds}s</span>
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Current Rank (useMemo): <span className="font-semibold text-gray-800">{rank}</span>
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setIsRunning((prev) => !prev)}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition"
          >
            {isRunning ? 'Pause Timer' : 'Resume Timer'}
          </button>
          <button
            onClick={() => setSeconds(0)}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-100 active:scale-95 transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Side-by-side comparison of MemoChild vs UnoptimizedChild */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MemoChild
          title="Memoized Score Card"
          score={score}
          onIncrement={handleIncrementScore}
        />
        <UnoptimizedChild label="Standard Static Card" />
      </div>
    </section>
  );
}
