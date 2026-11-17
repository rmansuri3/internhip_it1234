import React from "react";

export default function About() {
  return (
    <section className="card">
      <span className="eyebrow">ABOUT</span>
      <h1>About This Application</h1>
      <p>This is a multi-page React single-page application. React Router changes the displayed page without a full browser reload.</p>
      <h2>Concepts used</h2>
      <ul className="feature-list">
        <li>BrowserRouter for routing context</li>
        <li>Routes and Route for page mapping</li>
        <li>NavLink for navigation and active styling</li>
        <li>useParams for reading dynamic URL parameters</li>
      </ul>
    </section>
  );
}
