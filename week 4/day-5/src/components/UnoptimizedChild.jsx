import React, { useRef } from 'react';

export default function UnoptimizedChild({ label }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  console.log(`[Unoptimized] "${label}" rendered! (Count: ${renderCount.current})`);

  return (
    <div className="p-5 bg-white rounded-xl shadow-md border border-amber-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
            Without React.memo
          </span>
          <span className="text-xs font-mono text-gray-500">
            Renders: {renderCount.current}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mt-3">{label}</h3>
        <p className="text-xs text-gray-500 mt-2">
          Re-renders every 1 second whenever the parent Timer state updates, even though its props never change.
        </p>
      </div>
    </div>
  );
}
