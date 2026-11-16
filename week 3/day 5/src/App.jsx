import { useState } from "react";
import LoginForm from "./components/LoginForm.jsx";
import Child from "./components/Child.jsx";

export default function App() {
  const [message, setMessage] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [role, setRole] = useState("user");
  const [clickCount, setClickCount] = useState(0);

  const showParentMessage = () => {
    setMessage("The child component called a function passed by its parent.");
  };

  const handleButtonClick = () => {
    setClickCount((count) => count + 1);
  };

  const boxStyle = {
    color: "#1d4ed8",
    padding: "12px",
    background: "#eff6ff",
    borderRadius: "10px",
    fontWeight: 600,
  };

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">MERN FULL STACK INTERNSHIP · WEEK 3 · DAY 5</p>
        <h1>React Event Handling &amp; Conditional Rendering</h1>
        <p className="subtitle">
          A practical demonstration of React events, function props, conditional
          rendering, and dynamic styling.
        </p>
      </header>

      <section className="panel">
        <div className="section-heading">
          <span className="number">01</span>
          <div>
            <h2>Login Form</h2>
            <p>Task 1 and Task 2 from the internship PDF</p>
          </div>
        </div>
        <LoginForm />
      </section>

      <section className="panel">
        <div className="section-heading">
          <span className="number">02</span>
          <div>
            <h2>React Event Handling</h2>
            <p>onClick event and updating component state</p>
          </div>
        </div>
        <div className="demo-row">
          <button className="primary-button" onClick={handleButtonClick}>
            Click Me
          </button>
          <p className="result" aria-live="polite">
            Button clicked <strong>{clickCount}</strong> time(s).
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <span className="number">03</span>
          <div>
            <h2>Passing Functions as Props</h2>
            <p>The child component calls a function received from its parent</p>
          </div>
        </div>
        <Child onButtonClick={showParentMessage} />
        {message && <p className="notice" role="status">{message}</p>}
      </section>

      <section className="panel">
        <div className="section-heading">
          <span className="number">04</span>
          <div>
            <h2>Conditional Rendering</h2>
            <p>Using the && operator and ternary operator</p>
          </div>
        </div>
        <div className="demo-row">
          <label className="field-label" htmlFor="role">Select role</label>
          <select id="role" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {role === "admin" ? (
          <div className="role-card admin-card">
            <strong>Admin Panel</strong>
            <p>You can manage users and view administration settings.</p>
          </div>
        ) : (
          <div className="role-card">
            <strong>User Panel</strong>
            <p>You are viewing the standard user dashboard.</p>
          </div>
        )}
        {role === "user" && <p className="muted">This message is rendered with the && operator.</p>}
      </section>

      <section className="panel">
        <div className="section-heading">
          <span className="number">05</span>
          <div>
            <h2>Inline and External CSS</h2>
            <p>Both styling methods shown below</p>
          </div>
        </div>
        <p style={boxStyle}>This paragraph uses an inline style object.</p>
        <p className="external-style">This paragraph uses an external CSS class.</p>
      </section>

      <section className="panel">
        <div className="section-heading">
          <span className="number">06</span>
          <div>
            <h2>Dynamic Class Names</h2>
            <p>The CSS class changes according to state</p>
          </div>
        </div>
        <button className="secondary-button" onClick={() => setIsActive((active) => !active)}>
          {isActive ? "Deactivate Box" : "Activate Box"}
        </button>
        <div className={isActive ? "dynamic-box active-box" : "dynamic-box inactive-box"}>
          {isActive ? "Active box" : "Inactive box"}
        </div>
      </section>

      <footer className="footer">
        <p>Week 3 · Day 5 — React Event Handling &amp; Conditional Rendering</p>
      </footer>
    </main>
  );
}
