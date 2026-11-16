# Week 3 – Day 6–7: React Personal Blog UI

A responsive personal blog interface built according to the supplied internship PDF.

## PDF requirements implemented

- React components: `Navbar`, `BlogList`, `BlogCard`, `Footer`
- Props: blog post data is passed from `BlogList` to each `BlogCard`
- State: search text, active category and post detail visibility
- Dynamic list rendering: `array.map()` with stable keys
- Styling: external CSS plus inline style example
- Responsive layout for desktop and mobile

## Run locally

Install Node.js, then open this project folder in VS Code terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

To verify a production build:

```bash
npm run build
```

## Project structure

```text
Week-3-Day-6-7-React-Personal-Blog/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── index.js
    ├── App.js
    ├── App.css
    └── components/
        ├── Navbar.js
        ├── BlogList.js
        ├── BlogCard.js
        └── Footer.js
```

## Component responsibilities

- `Navbar.js`: site brand and navigation links.
- `BlogList.js`: receives post data and renders cards with `map()`.
- `BlogCard.js`: reusable post card; receives one post through props and toggles full details with state.
- `Footer.js`: reusable page footer.
- `App.js`: stores sample blog data, manages search/category state and composes the page.
