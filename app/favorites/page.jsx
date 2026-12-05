"use client";

import Link from "next/link";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectFavorites,
  toggleFavorite,
  clearFavorites,
} from "@/lib/features/favoritesSlice";
import MovieCard from "@/components/MovieCard";

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);
  const handleToggle = useCallback((m) => dispatch(toggleFavorite(m)), [dispatch]);

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">My Favorites ({favorites.length})</h1>
        {favorites.length > 0 && (
          <button className="link-btn" onClick={() => dispatch(clearFavorites())}>
            Clear all
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <p className="empty">
          No favorites yet. <Link href="/">Browse movies</Link> and tap ♡ to add some.
        </p>
      ) : (
        <div className="grid">
          {favorites.map((m) => (
            <MovieCard key={m.id} movie={m} isFavorite onToggle={handleToggle} />
          ))}
        </div>
      )}
    </div>
  );
}
