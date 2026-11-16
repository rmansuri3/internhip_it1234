import { useEffect, useState } from "react";

const cardStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "16px",
  background: "#ffffff",
};

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users. Please try again.");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading users.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    // Cleanup: cancel the request if this component unmounts.
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section className="panel">
        <div className="loading-row">
          <span className="spinner" aria-hidden="true" />
          <h2>Fetching users...</h2>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <h2>User List</h2>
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
          <h2>User List</h2>
          <p className="muted">Fetched from JSONPlaceholder API</p>
        </div>
        <span className="count-badge">{users.length} users</span>
      </div>

      <div className="data-grid">
        {users.map((user) => (
          <article key={user.id} className="user-card" style={cardStyle}>
            <div className="avatar" aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
            <p><strong>Company:</strong> {user.company.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
