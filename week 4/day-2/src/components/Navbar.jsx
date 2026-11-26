import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useContext(ThemeContext);
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  return (
    <nav className={`navbar ${theme}`}>
      <div className="nav-inner">
        <span className="brand">ContextApp</span>
        <div className="nav-right">
          <span className="theme-label">Current theme: {theme}</span>
          <button className="theme-button" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}