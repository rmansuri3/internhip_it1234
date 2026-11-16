import { useState } from "react";
import UserList from "./UserList";
import Posts from "./Posts";
import "./styles.css";

function CounterApp() {
  const [count, setCount] = useState(0);
  return (
    <section className="panel">
      <h2>Counter App</h2>
      <p className="demo-number">{count}</p>
      <div className="button-row">
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button className="secondary-button" onClick={() => setCount(count - 1)}>Decrement</button>
        <button className="secondary-button" onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <section className="panel">
      <h2>Registration Form</h2>
      <label htmlFor="register-name">Name</label>
      <input id="register-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" />
      <label htmlFor="register-email">Email</label>
      <input id="register-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" />
      <div className="preview-box">
        <strong>Live Preview</strong>
        <p>Name: {name || "Your name"}</p>
        <p>Email: {email || "Your email"}</p>
      </div>
    </section>
  );
}

function TextInputDemo() {
  const [text, setText] = useState("");
  return (
    <section className="panel">
      <h2>Text Input Demo</h2>
      <label htmlFor="text-demo">Type something</label>
      <input id="text-demo" value={text} onChange={(e) => setText(e.target.value)} placeholder="Start typing..." />
      <p className="preview-box">You typed: {text || "Nothing yet"}</p>
    </section>
  );
}

function ToggleDemo() {
  const [show, setShow] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <section className="panel">
      <h2>Conditional Rendering</h2>
      <button onClick={() => setShow((current) => !current)}>{show ? "Hide Message" : "Show Message"}</button>
      {show && <p className="preview-box">Hello Students!</p>}
      <hr className="soft-divider" />
      <button className="secondary-button" onClick={() => setLoggedIn((current) => !current)}>
        {loggedIn ? "Logout" : "Login Status"}
      </button>
      <p>{loggedIn ? "Welcome!" : "Please Login"}</p>
    </section>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setMessage("Enter email and password.");
      return;
    }
    setMessage("Form submitted! Demo only; no real login.");
  }

  return (
    <section className="panel">
      <h2>Login Form</h2>
      <form onSubmit={handleLogin}>
        <label htmlFor="login-email">Email</label>
        <input id="login-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setMessage(""); }} placeholder="Enter email" required />
        <label htmlFor="login-password">Password</label>
        <input id="login-password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value); setMessage(""); }} placeholder="Enter password" required />
        <label className="checkbox-label">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          Show password
        </label>
        <button type="submit">Login</button>
        {message && <p role="status" className="status-message">{message}</p>}
      </form>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-mark">R</div>
          <div>
            <p className="eyebrow">MERN FULL STACK INTERNSHIP</p>
            <h1>React State & Effects Lab</h1>
          </div>
          <span className="day-tag">WEEK 3 · DAY 3–4</span>
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <p className="eyebrow">HANDS-ON PRACTICE</p>
          <h2>React <span>State, Hooks & useEffect</span></h2>
          <p>Practice useState, controlled forms, conditional rendering, API fetching, dependency arrays, loading/error states and cleanup functions.</p>
        </section>

        <div className="task-label"><span>A</span> Day 3 — State and forms</div>
        <div className="demo-grid">
          <CounterApp />
          <RegistrationForm />
          <TextInputDemo />
          <ToggleDemo />
          <LoginForm />
        </div>

        <div className="task-label"><span>01</span> Day 4 — Fetch public API users</div>
        <UserList />

        <div className="task-label"><span>02</span> Day 4 — Display the first 10 posts</div>
        <Posts />

        <section className="concepts panel">
          <h2>What this task demonstrates</h2>
          <div className="concept-grid">
            <div><strong>useEffect(..., [])</strong><p>Runs after mounting; React Strict Mode can run an extra setup/cleanup cycle during development.</p></div>
            <div><strong>Loading state</strong><p>Shows feedback while an API request is in progress.</p></div>
            <div><strong>Error state</strong><p>Displays a useful message if a request fails.</p></div>
            <div><strong>Cleanup</strong><p>AbortController cancels an in-flight request when the component unmounts.</p></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">Built with React, useState, useEffect and JSONPlaceholder</footer>
    </div>
  );
}
