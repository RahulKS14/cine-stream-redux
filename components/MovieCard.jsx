"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";

const IMG_BASE = "https://image.tmdb.org/t/p/w342";

// React.memo: card re-renders only when its own props change,
// not every time some other filter/movie changes.
function MovieCard({ movie, isFavorite, onToggle }) {
  const year = movie.release_date?.slice(0, 4) || "—";

  return (
    <article className="card">
      <Link href={`/movie/${movie.id}`} className="poster">
        {movie.poster_path ? (
          <Image
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="(max-width: 600px) 50vw, 200px"
          />
        ) : (
          <div className="no-poster">{movie.title}</div>
        )}
      </Link>
      <div className="card-body">
        <h3 title={movie.title}>{movie.title}</h3>
        <p className="meta">⭐ {movie.vote_average?.toFixed(1)} · {year}</p>
        <button
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggle(movie)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥ Remove" : "♡ Favorite"}
        </button>
      </div>
    </article>
  );
}

export default memo(MovieCard);
