# 🎬 Cine-Stream — Advanced State Architecture

> **Sprint 10 · Track A (Frontend)** — Next.js 15 movie discovery app with **Redux Toolkit** managing favorites, multi-filter search and dark/light theming.

🔗 **Live Demo:** [cine-stream-redux-lemon.vercel.app](https://cine-stream-redux-lemon.vercel.app/)
📦 **Repository:** [github.com/RahulKS14/cine-stream-redux](https://github.com/RahulKS14/cine-stream-redux)

---

## ✨ Features

- 🗂️ **Global Redux Store** — Single source of truth built with Redux Toolkit
- ❤️ **Favorites** — Add/remove movies; migrated from Context API to a Redux slice
- 🎛️ **Sidebar Filters** — Search, genre, minimum rating, release year range and sort
- ⚡ **Instant UI Sync** — Movie grid updates the moment any filter changes
- 🚀 **Render Optimization** — `useMemo`, `useCallback` and `React.memo`
- 🌗 **Dark / Light Theme** — Controlled entirely by the global store
- 💾 **Persistence** — Favorites and theme survive a browser refresh (localStorage sync)
- 🔍 **SEO** — Server-side rendering + dynamic `generateMetadata` for each movie page

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| State Management | Redux Toolkit + React-Redux |
| Data Source | TMDB API |
| Styling | CSS Variables (theme-driven) |
| Deployment | Vercel |

---

## 📋 Assignment Checklist

| Phase | Requirement | Status | Implementation |
|---|---|:---:|---|
| **P0** | Integrate Redux Toolkit + react-redux | ✅ | `lib/store.js` |
| **P0** | Global store + Provider wrapper | ✅ | `app/StoreProvider.jsx` |
| **P0** | Favorites migrated from Context API to a Slice | ✅ | `lib/features/favoritesSlice.js` |
| **P1** | Multifaceted sidebar filter | ✅ | `components/Sidebar.jsx` |
| **P1** | Filters mapped to global store, grid updates instantly | ✅ | `lib/features/filtersSlice.js`, `components/MovieGrid.jsx` |
| **P2** | `useMemo` / `useCallback` optimization | ✅ | `components/MovieGrid.jsx`, `components/MovieCard.jsx` |
| **P2** | Dark/Light Theme Manager via global state | ✅ | `lib/features/themeSlice.js`, `components/ThemeApplier.jsx` |
| Bonus | State persists after hard reload | ✅ | `lib/store.js` |

---

## 🧠 Redux Architecture


Store
├── favorites   →  { items: [ { id, title, poster_path, ... } ] }
├── filters     →  { search, genres[], minRating, yearFrom, yearTo, sortBy }
└── theme       →  { mode: "dark" | "light" }


### Dispatched Actions (visible in Redux DevTools)

| Slice | Actions |
|---|---|
| `favorites` | `toggleFavorite`, `addFavorite`, `removeFavorite`, `clearFavorites`, `hydrateFavorites` |
| `filters` | `setSearch`, `toggleGenre`, `setMinRating`, `setYearRange`, `setSortBy`, `resetFilters` |
| `theme` | `toggleTheme`, `setTheme` |

### Data Flow

User clicks filter  →  dispatch(action)  →  Slice reducer updates store
        →  useSelector re-reads state  →  useMemo recomputes list  →  Grid re-renders


---

## ⚡ Performance Optimizations

- **`useMemo`** — The filter + sort logic over the movie array runs only when the movies or filters change, not on unrelated updates such as toggling a favorite.
- **`useMemo` (Set)** — Favorite IDs are kept in a `Set` for O(1) lookups instead of searching the array for every card.
- **`useCallback`** — Event handlers keep the same reference between renders.
- **`React.memo`** — `MovieCard` re-renders only when its own props change.
- **Per-request store** — `makeStore()` + `useRef` makes sure state is never shared between users on the server.

---

## 📁 Project Structure

cine-stream-redux/
├── app/
│   ├── layout.js            # Root layout + StoreProvider
│   ├── page.js              # Home (SSR data fetch)
│   ├── StoreProvider.jsx    # Redux Provider + localStorage sync
│   ├── globals.css          # Theme variables
│   ├── favorites/page.jsx   # Favorites page
│   └── movie/[id]/page.js   # Movie detail + generateMetadata
├── components/
│   ├── Navbar.jsx           # Favorites count + theme toggle
│   ├── Sidebar.jsx          # Filter controls
│   ├── MovieGrid.jsx        # Filtered grid (useMemo)
│   ├── MovieCard.jsx        # Memoized card
│   ├── FavoriteButton.jsx
│   └── ThemeApplier.jsx
├── lib/
│   ├── store.js             # configureStore + persistence
│   ├── tmdb.js              # TMDB API helpers
│   └── features/
│       ├── favoritesSlice.js
│       ├── filtersSlice.js
│       └── themeSlice.js
├── PROMPTS.md               # AI prompt log
└── README.md

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18 or later
- A free TMDB API key → [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)

### Installation

# 1. Clone the repository
git clone https://github.com/RahulKS14/cine-stream-redux.git
cd cine-stream-redux

# 2. Install dependencies
npm install

# 3. Add environment variables
cp .env.example .env.local
# then open .env.local and paste your TMDB key

# 4. Start the dev server
npm run dev


Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description |
|---|---|
| `TMDB_API_KEY` | Your TMDB v3 API key (server-side only, never exposed to the browser) |

---

## 🔬 How to Verify Redux State

1. Install the [Redux DevTools](https://chromewebstore.google.com/detail/redux-devtools/lmhkpmbekcdmmpfjgkecbjfnbkpheokf) Chrome extension
2. Open the [live demo](https://cine-stream-redux-lemon.vercel.app/) → press **F12** → open the **Redux** tab
3. Favorite a movie, change a filter, or toggle the theme
4. Watch the actions appear and inspect the updated state in the **State** / **Diff** tabs

---

## 🤖 AI Usage

AI was used for concept explanation and debugging, as allowed by the sprint policy. The full prompt log is in [`PROMPTS.md`](./PROMPTS.md).

---

## 👤 Author

**Rahul** — [@RahulKS14](https://github.com/RahulKS14)

---

<p align="center">Built with ❤️ using Next.js & Redux Toolkit · Data provided by <a href="https://www.themoviedb.org/">TMDB</a></p>
