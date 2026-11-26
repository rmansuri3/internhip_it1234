import Card from "../components/Card";
import analyticsData from "../data/analyticsData.json";

export default function Dashboard() {
  const { stats, monthlyRevenue } = analyticsData;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Analytics Overview</h2>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <Card
            key={i}
            title={s.title}
            value={s.value}
            change={s.change}
            positive={s.positive}
          />
        ))}
      </div>

      {/* CSS-Only Static Bar Chart */}
      <div className="mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Monthly Revenue Overview</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Static CSS bar chart visualization (Jan – Jun)
            </p>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            2026 Fiscal
          </span>
        </div>

        <div className="h-52 flex items-end justify-around gap-4 pt-6 border-b border-gray-200 dark:border-gray-700 px-2">
          {monthlyRevenue.map((item) => (
            <div key={item.month} className="flex flex-col items-center flex-1 group">
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 mb-2 opacity-80 group-hover:opacity-100">
                ${item.amount.toLocaleString()}
              </span>
              <div
                className={`w-full max-w-12 ${item.height} bg-blue-500 dark:bg-blue-600 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 rounded-t-lg transition-all duration-300`}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-around gap-4 pt-3 px-2">
          {monthlyRevenue.map((item) => (
            <span
              key={item.month}
              className="flex-1 text-center text-xs font-medium text-gray-500 dark:text-gray-400"
            >
              {item.month}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
