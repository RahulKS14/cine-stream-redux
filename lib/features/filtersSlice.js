import { createSlice } from "@reduxjs/toolkit";

const currentYear = new Date().getFullYear();

export const initialFilters = {
  search: "",
  genres: [], // selected genre ids
  minRating: 0, // 0 - 10
  yearFrom: 1950,
  yearTo: currentYear,
  sortBy: "popularity", // popularity | rating | newest | title
};

const filtersSlice = createSlice({
  name: "filters",
  initialState: initialFilters,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    toggleGenre(state, action) {
      const id = action.payload;
      state.genres = state.genres.includes(id)
        ? state.genres.filter((g) => g !== id)
        : [...state.genres, id];
    },
    setMinRating(state, action) {
      state.minRating = Number(action.payload);
    },
    setYearRange(state, action) {
      const { from, to } = action.payload;
      if (from !== undefined) state.yearFrom = Number(from);
      if (to !== undefined) state.yearTo = Number(to);
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters() {
      return initialFilters;
    },
  },
});

export const { setSearch, toggleGenre, setMinRating, setYearRange, setSortBy, resetFilters } =
  filtersSlice.actions;

export const selectFilters = (state) => state.filters;

export default filtersSlice.reducer;
