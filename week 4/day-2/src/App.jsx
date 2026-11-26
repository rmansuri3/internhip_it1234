import { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./components/Home";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("app-theme") === "dark" ? "dark" : "light");
  const updateTheme = (nextTheme) => {
    setTheme(nextTheme);
    localStorage.setItem("app-theme", nextTheme);
  };
  return (
    <ThemeContext.Provider value={{ theme, setTheme: updateTheme }}>
      <div className={`app ${theme}`}>
        <Navbar />
        <main className="main-content"><Home /></main>
        <footer className="footer">Week 4 – Day 2 · Props Drilling & Context API</footer>
      </div>
    </ThemeContext.Provider>
  );
}