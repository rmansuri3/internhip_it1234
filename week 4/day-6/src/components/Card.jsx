export default function Card({ title, value, change, positive }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:scale-105 hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-500 dark:text-gray-400 text-sm font-medium">
          {title}
        </h2>
        {change && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              positive
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                : "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300"
            }`}
          >
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
