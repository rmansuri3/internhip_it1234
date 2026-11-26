# Week 4 – Day 2: Props Drilling & Context API

Completes the required PDF tasks:
- Creates `ThemeContext.js` with `createContext`.
- Wraps the application in `ThemeContext.Provider`.
- Stores `theme` and `setTheme` in state.
- Applies the current theme class to the root app wrapper.
- Uses `useContext(ThemeContext)` in Navbar.
- Adds a Light/Dark toggle that changes the whole application.
- Styles the navbar and content for both themes.
- Bonus: persists the selected theme in `localStorage` and adds CSS transitions.

## Run
Install Node.js LTS, open this folder in VS Code terminal:
```bash
npm install
npm run dev
```
Open the localhost URL Vite prints (usually http://localhost:5173).

## Production build
```bash
npm run build
```

Important files:
- `src/ThemeContext.js`: shared context.
- `src/App.jsx`: theme state and provider.
- `src/components/Navbar.jsx`: context consumer and toggle button.
- `src/components/Home.jsx`: displays the active global theme.
