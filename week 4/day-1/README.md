# Week 4 – Day 1: React Router & Navigation

This project completes the practical tasks in the Week-4-Day-1 PDF.

## Included tasks
1. Four pages: Home, About, Contact and Dashboard.
2. Navigation bar built with `NavLink`.
3. Active navigation link highlighting.
4. Dynamic route `/post/:postId` using `useParams()`.
5. Bonus 404 Not Found page.
6. Responsive navigation layout.

## Run the project

Install Node.js (LTS), then open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Test routes
- `/`
- `/about`
- `/contact`
- `/dashboard`
- `/post/10`
- `/post/55`
- `/this-page-does-not-exist` (404)

## Build check

```bash
npm run build
```

The app uses `BrowserRouter` in `src/main.jsx`, and `Routes` / `Route` in `src/App.jsx`.
