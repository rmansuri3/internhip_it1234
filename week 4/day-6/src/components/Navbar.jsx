import { useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ onToggleSidebar }) {
  const { dark, toggleTheme } = useTheme();
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/users": "Users Management",
    "/reports": "Reports Overview",
    "/settings": "Application Settings",
  };

  const title = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label="Open Menu"
        >
          ☰
        </button>
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium rounded-md transition-all"
      >
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}
