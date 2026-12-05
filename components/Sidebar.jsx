"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectFilters,
  setSearch,
  toggleGenre,
  setMinRating,
  setYearRange,
  setSortBy,
  resetFilters,
} from "@/lib/features/filtersSlice";

export default function Sidebar({ genres }) {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);

  // useCallback: handlers keep the same reference between renders
  const onGenre = useCallback((id) => dispatch(toggleGenre(id)), [dispatch]);
  const onReset = useCallback(() => dispatch(resetFilters()), [dispatch]);

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <h2>Filters</h2>
        <button className="link-btn" onClick={onReset}>Reset</button>
      </div>

      <label className="field">
        <span>Search</span>
        <input
          type="text"
          placeholder="Movie title..."
          value={filters.search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
      </label>

      <label className="field">
        <span>Sort by</span>
        <select value={filters.sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
          <option value="popularity">Popularity</option>
          <option value="rating">Rating (high → low)</option>
          <option value="newest">Newest first</option>
          <option value="title">Title (A → Z)</option>
        </select>
      </label>

      <label className="field">
        <span>Minimum rating: <b>{filters.minRating.toFixed(1)} ⭐</b></span>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={filters.minRating}
          onChange={(e) => dispatch(setMinRating(e.target.value))}
        />
      </label>

      <div className="field">
        <span>Release year</span>
        <div className="year-row">
          <input
            type="number"
            min="1900"
            max={filters.yearTo}
            value={filters.yearFrom}
            onChange={(e) => dispatch(setYearRange({ from: e.target.value }))}
            aria-label="From year"
          />
          <span>to</span>
          <input
            type="number"
            min={filters.yearFrom}
            max="2100"
            value={filters.yearTo}
            onChange={(e) => dispatch(setYearRange({ to: e.target.value }))}
            aria-label="To year"
          />
        </div>
      </div>

      <div className="field">
        <span>Genres</span>
        <div className="genre-list">
          {genres.map((g) => (
            <label key={g.id} className="chip">
              <input
                type="checkbox"
                checked={filters.genres.includes(g.id)}
                onChange={() => onGenre(g.id)}
              />
              {g.name}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
