# 🎬 Cine-Stream — Sprint 10 (Track A: Redux Toolkit)

Next.js 15 (App Router) movie app with **Redux Toolkit** managing favorites, filters and theme.

## Features
| Phase | What | Where |
|---|---|---|
| P0 | Global store + Provider | `lib/store.js`, `app/StoreProvider.jsx` |
| P0 | Favorites moved from Context API → Redux slice | `lib/features/favoritesSlice.js` |
| P1 | Sidebar filters (search, genre, min rating, year range, sort) in global store | `components/Sidebar.jsx`, `lib/features/filtersSlice.js` |
| P1 | Grid updates instantly from store | `components/MovieGrid.jsx` |
| P2 | `useMemo` / `useCallback` / `React.memo` | `MovieGrid.jsx`, `Sidebar.jsx`, `MovieCard.jsx` |
| P2 | Dark/Light theme controlled by Redux | `lib/features/themeSlice.js`, `components/ThemeApplier.jsx` |
| Extra | localStorage sync (state survives refresh) | `lib/store.js` |

## Run locally
```bash
npm install
cp .env.example .env.local   # paste your TMDB key
npm run dev
```
Open http://localhost:3000. Without a key the app shows demo movies.

## Deploy (Vercel)
Import the GitHub repo in Vercel → add env variable `TMDB_API_KEY` → Deploy.

## Redux actions (visible in Redux DevTools)
`favorites/toggleFavorite`, `favorites/clearFavorites`, `favorites/hydrateFavorites`,
`filters/setSearch`, `filters/toggleGenre`, `filters/setMinRating`, `filters/setYearRange`,
`filters/setSortBy`, `filters/resetFilters`, `theme/toggleTheme`, `theme/setTheme`
