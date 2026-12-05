"use client";

import { useDispatch, useSelector } from "react-redux";
import { selectIsFavorite, toggleFavorite } from "@/lib/features/favoritesSlice";

// Used on the Server-rendered movie detail page.
export default function FavoriteButton({ movie }) {
  const dispatch = useDispatch();
  const isFav = useSelector(selectIsFavorite(movie.id));

  return (
    <button
      className={`fav-btn big ${isFav ? "active" : ""}`}
      onClick={() => dispatch(toggleFavorite(movie))}
      aria-pressed={isFav}
    >
      {isFav ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
    </button>
  );
}
