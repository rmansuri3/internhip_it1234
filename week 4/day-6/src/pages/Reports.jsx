import analyticsData from "../data/analyticsData.json";

export default function Reports() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Reports Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analyticsData.reports.map((report) => (
          <div
            key={report.id}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700 flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-mono text-blue-600 dark:text-blue-400">
                {report.id} • {report.date}
              </span>
              <h3 className="text-lg font-semibold mt-1">{report.title}</h3>
            </div>

            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                report.status === "Completed"
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
              }`}
            >
              {report.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
