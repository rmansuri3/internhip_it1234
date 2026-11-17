import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="card not-found">
      <span className="error-code">404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button" to="/">Go to Home</Link>
    </section>
  );
}
