import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">⌕</span>
        <h3>No stories found</h3>
        <p>Try another search term or choose a different category.</p>
      </div>
    );
  }

  return (
    <div className="blog-grid">
      {posts.map((post, index) => (
        <BlogCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
}
