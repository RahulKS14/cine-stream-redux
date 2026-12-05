"use client";

import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectFilters } from "@/lib/features/filtersSlice";
import { selectFavorites, toggleFavorite } from "@/lib/features/favoritesSlice";
import MovieCard from "./MovieCard";

// Only the fields we need are stored in Redux (keeps the store small).
const toFavorite = (m) => ({
  id: m.id,
  title: m.title,
  poster_path: m.poster_path,
  vote_average: m.vote_average,
  release_date: m.release_date,
});

export default function MovieGrid({ movies }) {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const favorites = useSelector(selectFavorites);

  // useMemo: Set of favorite ids, rebuilt only when favorites change (O(1) lookups)
  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  // useMemo: expensive filter + sort runs ONLY when movies or filters change,
  // not when e.g. a favorite is toggled.
  const visibleMovies = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const result = movies.filter((m) => {
      const year = Number(m.release_date?.slice(0, 4)) || 0;
      if (q && !m.title.toLowerCase().includes(q)) return false;
      if (m.vote_average < filters.minRating) return false;
      if (year < filters.yearFrom || year > filters.yearTo) return false;
      if (filters.genres.length && !filters.genres.every((g) => m.genre_ids.includes(g)))
        return false;
      return true;
    });

    const sorters = {
      popularity: (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0),
      rating: (a, b) => b.vote_average - a.vote_average,
      newest: (a, b) => (b.release_date || "").localeCompare(a.release_date || ""),
      title: (a, b) => a.title.localeCompare(b.title),
    };
    return [...result].sort(sorters[filters.sortBy]);
  }, [movies, filters]);

  // useCallback: stable function so memoized MovieCards don't re-render needlessly
  const handleToggle = useCallback(
    (movie) => dispatch(toggleFavorite(toFavorite(movie))),
    [dispatch]
  );

  return (
    <section>
      <p className="result-count">
        Showing <b>{visibleMovies.length}</b> of {movies.length} movies
      </p>
      {visibleMovies.length === 0 ? (
        <p className="empty">No movies match these filters. Try resetting them.</p>
      ) : (
        <div className="grid">
          {visibleMovies.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              isFavorite={favoriteIds.has(m.id)}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </section>
  );
}
