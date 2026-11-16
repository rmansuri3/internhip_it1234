# Week 3 – Day 2: JSX & Components

Completed React practical covering:
- Task 1: reusable Header and Footer components
- Task 2: Greeting component receiving `name` and `topic` through props
- Task 3: reusable ProfileCard component receiving `name`, `role`, `image`, and `description`
- Bonus: render profile cards from an array using `.map()` and stable `key` values

## Run in VS Code

1. Install Node.js LTS from https://nodejs.org/ if it is not installed.
2. Extract this ZIP file.
3. Open the extracted `week3_day2_react_task` folder in VS Code.
4. Open Terminal → New Terminal.
5. Run `npm install`.
6. Run `npm run dev`.
7. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Folder structure

```text
week3_day2_react_task/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── components/
        ├── Header.jsx
        ├── Footer.jsx
        ├── Greeting.jsx
        └── ProfileCard.jsx
```

## How it works

- `main.jsx` mounts the React app into the HTML element with id `root`.
- `App.jsx` composes the page by importing reusable components.
- `Header.jsx` and `Footer.jsx` satisfy Task 1.
- `Greeting.jsx` reads values from `props`, satisfying Task 2.
- `ProfileCard.jsx` displays a reusable profile card, satisfying Task 3.
- The `profiles` array and `.map()` in `App.jsx` satisfy the bonus challenge.
- `key={profile.id}` gives each rendered list item a stable identity for React.

Note: profile photos and Google Fonts use external URLs, so those assets need an internet connection. The app itself can run without them.
