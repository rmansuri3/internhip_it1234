import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function Home() {
  const { theme } = useContext(ThemeContext);
  return (
    <section className="content-card">
      <span className="eyebrow">WEEK 4 · DAY 2</span>
      <h1>Props Drilling & Context API</h1>
      <p className="lead">Share application data across components without passing props through every intermediate component.</p>
      <div className="status-panel">
        <span className="status-dot"></span>
        <div><strong>Global theme is {theme} mode</strong><p>Use the button in the navigation bar to change the entire app theme.</p></div>
      </div>
      <h2>Concepts demonstrated</h2>
      <ul>
        <li><code>createContext()</code> creates a context.</li>
        <li><code>ThemeContext.Provider</code> shares the theme and setter.</li>
        <li><code>useContext()</code> reads shared values in components.</li>
        <li>The Navbar changes the theme globally without prop drilling.</li>
      </ul>
    </section>
  );
}