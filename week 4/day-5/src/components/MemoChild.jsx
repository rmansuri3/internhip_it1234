import React, { useRef } from 'react';

const MemoChild = React.memo(function MemoChild({ title, score, onIncrement }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  console.log(`[React.memo] "${title}" rendered! (Count: ${renderCount.current})`);

  return (
    <div className="p-5 bg-white rounded-xl shadow-md border border-emerald-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
            React.memo Optimized
          </span>
          <span className="text-xs font-mono text-gray-500">
            Renders: {renderCount.current}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mt-3">{title}</h3>
        <p className="text-gray-600 text-sm mt-1">
          Current Score: <span className="font-semibold text-gray-900">{score}</span>
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Does NOT re-render every second when the parent Timer ticks—only re-renders when its own props change.
        </p>
      </div>

      <button
        onClick={onIncrement}
        className="mt-4 bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 active:scale-95 transition"
      >
        Increase Score (+10)
      </button>
    </div>
  );
});

export default MemoChild;
