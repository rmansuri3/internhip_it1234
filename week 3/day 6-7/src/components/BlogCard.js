import { useState } from "react";

export default function BlogCard({ post, index }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className={`blog-card ${index === 0 ? "featured-card" : ""}`}>
      <div className={`card-art ${post.accent}`}>
        <span className="card-number">{post.initials}</span>
        <span className="card-art-word">{post.category === "Technology" ? "BUILD" : post.category === "Productivity" ? "FOCUS" : post.category === "Design" ? "FORM" : "GROW"}</span>
        <span className="card-art-dot" />
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span className="category-label">{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h3>{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        {showDetails && <p className="card-details">{post.content}</p>}
        <div className="card-bottom">
          <span className="read-time">{post.readTime}</span>
          <button
            className="read-more"
            onClick={() => setShowDetails((visible) => !visible)}
            type="button"
            aria-expanded={showDetails}
          >
            {showDetails ? "Show less" : "Read story"} <span>{showDetails ? "↑" : "↗"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
