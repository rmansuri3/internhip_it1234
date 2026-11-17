import React from "react";
import { Link, useParams } from "react-router-dom";

export default function PostDetails() {
  const { postId } = useParams();

  return (
    <section className="card">
      <span className="eyebrow">DYNAMIC ROUTE</span>
      <h1>Post Details</h1>
      <p>The post ID is read from the URL using <code>useParams()</code>.</p>
      <div className="id-display">
        <span>Post ID</span>
        <strong>{postId}</strong>
      </div>
      <p className="muted">Try changing the number in the URL, for example <code>/post/10</code> or <code>/post/55</code>.</p>
      <Link className="text-link" to="/dashboard">← Back to Dashboard</Link>
    </section>
  );
}
