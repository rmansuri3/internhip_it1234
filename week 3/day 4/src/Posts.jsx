import { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts. Please try again.");
        }

        const data = await response.json();
        setPosts(data.slice(0, 10));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading posts.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    // Cleanup: cancel the request if this component unmounts.
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section className="panel">
        <div className="loading-row">
          <span className="spinner" aria-hidden="true" />
          <h2>Fetching posts...</h2>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <h2>Posts</h2>
        <p className="error-message" role="alert">{error}</p>
        <button className="secondary-button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Latest Posts</h2>
          <p className="muted">Showing the first 10 posts from the API</p>
        </div>
        <span className="count-badge">{posts.length} posts</span>
      </div>

      <div className="posts-list">
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <span className="post-number">POST {String(post.id).padStart(2, "0")}</span>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
