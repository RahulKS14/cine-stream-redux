import { createSlice } from "@reduxjs/toolkit";

// Replaces the old FavoritesContext from Sprint 08/09.
const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { items: [] },
  reducers: {
    addFavorite(state, action) {
      const movie = action.payload;
      if (!state.items.some((m) => m.id === movie.id)) {
        state.items.push(movie); // RTK uses Immer, so "mutating" is safe here
      }
    },
    removeFavorite(state, action) {
      state.items = state.items.filter((m) => m.id !== action.payload);
    },
    toggleFavorite(state, action) {
      const movie = action.payload;
      const exists = state.items.some((m) => m.id === movie.id);
      state.items = exists
        ? state.items.filter((m) => m.id !== movie.id)
        : [...state.items, movie];
    },
    clearFavorites(state) {
      state.items = [];
    },
    hydrateFavorites(state, action) {
      state.items = action.payload ?? [];
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites, hydrateFavorites } =
  favoritesSlice.actions;

// Selectors
export const selectFavorites = (state) => state.favorites.items;
export const selectFavoritesCount = (state) => state.favorites.items.length;
export const selectIsFavorite = (id) => (state) => state.favorites.items.some((m) => m.id === id);

export default favoritesSlice.reducer;
