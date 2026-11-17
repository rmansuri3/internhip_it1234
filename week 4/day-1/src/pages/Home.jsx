import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero card">
      <span className="eyebrow">WEEK 4 · DAY 1</span>
      <h1>Welcome to the Home Page</h1>
      <p>This React application demonstrates client-side navigation using React Router.</p>
      <div className="actions">
        <Link className="button" to="/about">Explore About</Link>
        <Link className="button secondary" to="/post/101">Open sample post</Link>
      </div>
    </section>
  );
}
