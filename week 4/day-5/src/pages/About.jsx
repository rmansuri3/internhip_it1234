import React from 'react';

export default function About() {
  console.log('[Lazy Loaded] About page component loaded & rendered!');

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-purple-200 space-y-4">
      <span className="inline-block text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-purple-100 text-purple-700">
        Task 3 — Loaded via React.lazy & Suspense
      </span>
      <h2 className="text-2xl font-bold text-gray-900">About This Optimization Demo</h2>
      <p className="text-gray-600 text-sm leading-relaxed">
        This page was dynamically imported on demand using <code className="bg-gray-100 px-1.5 py-0.5 rounded text-purple-700">React.lazy()</code> and wrapped in <code className="bg-gray-100 px-1.5 py-0.5 rounded text-purple-700">&lt;Suspense&gt;</code>. Its JavaScript chunk is only fetched when you switch to the About view, keeping the initial bundle fast and lightweight.
      </p>
      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
        <li><strong>React.memo:</strong> Skips child re-renders when props remain equal.</li>
        <li><strong>useCallback:</strong> Preserves function identity across parent ticks.</li>
        <li><strong>useMemo:</strong> Caches computed values between renders.</li>
        <li><strong>Code Splitting:</strong> Splits routes/pages into smaller bundles.</li>
      </ul>
    </div>
  );
}
