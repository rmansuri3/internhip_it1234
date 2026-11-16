# Week 3 – Day 4: useEffect Hook & Component Lifecycle

## Included tasks
1. Fetch users from `https://jsonplaceholder.typicode.com/users`.
2. Display user name, email, city, and company.
3. Fetch posts from `https://jsonplaceholder.typicode.com/posts` and show the first 10.
4. Add loading indicators and error states.
5. Use `useEffect` with an empty dependency array.
6. Use `AbortController` cleanup to cancel a pending fetch when a component unmounts.

## How to add this to your Vite React project
1. Copy `src/UserList.jsx`, `src/Posts.jsx`, `src/App.jsx`, and `src/styles.css` into your project's `src` folder.
2. Replace the existing `src/App.jsx` with the provided version for the Day 4 task.
3. Ensure `src/main.jsx` imports `App` from `./App.jsx` and `src/main.jsx` imports the CSS only through `App.jsx` (or remove any duplicate stylesheet import).
4. In the project terminal, run `npm install` if dependencies are not installed, then `npm run dev`.
5. Open the local URL shown by Vite.

## API note
The app requires an internet connection to load data from JSONPlaceholder. This is a learning demo, not a production application.
