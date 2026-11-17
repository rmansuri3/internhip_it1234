import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <section className="card">
      <span className="eyebrow">DASHBOARD</span>
      <h1>Dashboard</h1>
      <p>Use the sample links below to test dynamic routing.</p>
      <div className="post-links">
        <Link to="/post/10">View Post 10 <span>→</span></Link>
        <Link to="/post/55">View Post 55 <span>→</span></Link>
        <Link to="/post/101">View Post 101 <span>→</span></Link>
      </div>
    </section>
  );
}
