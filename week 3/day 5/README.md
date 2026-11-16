# Week 3 – Day 5 React Internship Task

This project implements the topics and both hands-on tasks described in the supplied PDF.

## Features
1. Login form with controlled input (`onChange`) and form submission (`onSubmit`).
2. `event.preventDefault()` prevents page reload.
3. Conditional login UI: form hides after login and displays `Welcome, username!`.
4. Logout resets the login state.
5. Button click event (`onClick`) with a click counter.
6. Passing a function from the parent component to a child component through props.
7. Conditional rendering using `&&` and the ternary operator.
8. Inline CSS and external CSS.
9. Dynamic CSS classes based on React state.

## Run the project

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
```

## Project structure

```text
Week-3-Day-5-React-Task/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── LoginForm.jsx
        └── Child.jsx
```

## PDF task mapping

- Task 1: `src/components/LoginForm.jsx`
- Task 2: Conditional welcome message in `src/components/LoginForm.jsx`
- Event handling, function props, role-based rendering, inline/external CSS, dynamic classes: `src/App.jsx` and `src/components/Child.jsx`
