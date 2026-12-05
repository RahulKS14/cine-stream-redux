import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./features/favoritesSlice";
import filtersReducer from "./features/filtersSlice";
import themeReducer from "./features/themeSlice";

export const STORAGE_KEY = "cine-stream-state";

// In Next.js App Router we create a NEW store per request/browser session
// (a global singleton would leak state between users on the server).
export const makeStore = () =>
  configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
      theme: themeReducer,
    },
    devTools: true, // kept ON in production too, so the live Vercel demo shows Redux DevTools
  });

// ---- localStorage persistence (FAQ #4: state survives a hard reload) ----
export function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePersistedState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ favorites: state.favorites.items, theme: state.theme.mode })
    );
  } catch {
    /* storage full or blocked – ignore */
  }
}
