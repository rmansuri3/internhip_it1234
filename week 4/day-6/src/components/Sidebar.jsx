import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { to: "/", label: "Dashboard" },
    { to: "/users", label: "Users" },
    { to: "/reports", label: "Reports" },
    { to: "/settings", label: "Settings" },
  ];

  const linkClass = ({ isActive }) =>
    `px-4 py-2.5 rounded-lg font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-300 hover:bg-gray-800 hover:text-blue-400"
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Drawer (Mobile) & Fixed Column (Desktop) */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-blue-400">
              Admin Panel
            </h2>
            <button
              onClick={onClose}
              className="md:hidden text-gray-400 hover:text-white text-xl"
              aria-label="Close Sidebar"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={onClose}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-gray-800 text-xs text-gray-400">
          MERN Stack Internship • v1.0
        </div>
      </aside>
    </>
  );
}
