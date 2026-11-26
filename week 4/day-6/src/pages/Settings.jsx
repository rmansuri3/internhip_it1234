import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Settings() {
  const { dark, toggleTheme } = useTheme();
  const [siteName, setSiteName] = useState("Admin Panel");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-semibold">Application Settings</h2>

      <form
        onSubmit={handleSave}
        className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700 space-y-5"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Workspace Name</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-sm font-medium">Dark Mode Appearance</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Toggle global dashboard theme via Context API
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-200 dark:bg-gray-700 hover:opacity-90 transition"
          >
            {dark ? "Enabled" : "Disabled"}
          </button>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-sm font-medium">Email Notifications</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Receive daily summary reports
            </p>
          </div>
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
          >
            Save Changes
          </button>
          {saved && (
            <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
              ✓ Settings saved!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
