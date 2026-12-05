# Prompts.md — Sprint 10 (Track A)

> AI log. Fill in your real prompts in your own words. Keep it honest.

## Prompt 1 — Store setup
**Prompt:** "How do I set up Redux Toolkit in a Next.js 15 App Router project without leaking state between users?"
**What I learned / used:** Create the store with a `makeStore()` function and keep it in a `useRef` inside a `"use client"` StoreProvider.

## Prompt 2 — Context → Slice migration
**Prompt:** "Help me move my FavoritesContext logic into a Redux slice with add/remove/toggle actions."
**What I learned / used:** `createSlice` + Immer lets me write "mutating" code safely; selectors read from the store.

## Prompt 3 — Sidebar filters
**Prompt:** "How do I keep genre, rating, and year filters in the Redux store and filter the grid?"
**What I learned / used:** `filtersSlice` holds filter params; `MovieGrid` reads them with `useSelector`.

## Prompt 4 — Optimization + theme
**Prompt:** "Where should I use useMemo and useCallback when filtering a large movie array? How do I make dark mode controlled by Redux?"
**What I learned / used:** `useMemo` for the filtered list, `useCallback` + `React.memo` for cards, `themeSlice` + `data-theme` CSS variables.

## Prompt 5 — Persist on refresh
**Prompt:** "My Redux state disappears on refresh. How do I sync it with localStorage in Next.js?"
**What I learned / used:** Load saved state in `useEffect` after mount (avoids hydration mismatch) and save in `store.subscribe`.

## Bugs fixed
- (write any errors you hit and how you fixed them)
