import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (username.trim() !== "") {
      setError("");
      setIsLoggedIn(true);
    } else {
      setError("Please enter your username before logging in.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setError("");
  };

  return (
    <div className="login-area">
      {!isLoggedIn && (
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          {error && <p className="error" role="alert">{error}</p>}
          <button className="primary-button" type="submit">Login</button>
        </form>
      )}

      {isLoggedIn && (
        <div className="welcome-card" role="status">
          <div>
            <p className="success-label">LOGIN SUCCESSFUL</p>
            <h3>Welcome, {username}!</h3>
            <p>You are now logged in. The login form is hidden.</p>
          </div>
          <button className="secondary-button" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}
