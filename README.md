# Nested Routing in React

A small React app built with Vite to demonstrate nested routing using `react-router-dom`.

## Project overview

- `Home` page with a link to the dashboard.
- `Dashboard` page with nested routes for:
  - `Profile`
  - `Account`
  - `Security`
- Uses React Router v6+ nested `<Routes>` and `<Outlet />`.
- Includes app-specific styles for the home page and dashboard layout.

## Available scripts

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## File structure

- `src/App.jsx` — router setup with nested dashboard routes.
- `src/main.jsx` — app bootstrap and React root.
- `src/pages/Home.jsx` — landing page.
- `src/pages/Dashboard.jsx` — dashboard shell with navigation and `<Outlet />`.
- `src/pages/Profile.jsx` — nested profile page.
- `src/pages/Account.jsx` — nested account page.
- `src/pages/Security.jsx` — nested security page.
- `src/App.css` — app-specific styles.
- `src/index.css` — global theme and base styles.

## Notes

This project is intended for learning how nested routing works in React Router and how to organize route-based page components in a simple Vite app.
