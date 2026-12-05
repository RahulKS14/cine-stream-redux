import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovie, IMG } from "@/lib/tmdb";
import FavoriteButton from "@/components/FavoriteButton";

// Next.js 15: params is a Promise, so it must be awaited.
export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie) return { title: "Movie not found" };
  return {
    title: movie.title,
    description: movie.overview?.slice(0, 155),
    openGraph: { images: movie.poster_path ? [IMG(movie.poster_path)] : [] },
  };
}

export default async function MoviePage({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie) notFound();

  const favData = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
  };

  return (
    <div className="detail">
      <Link href="/" className="back">← Back</Link>
      <div className="detail-inner">
        <div className="detail-poster">
          {movie.poster_path ? (
            <Image src={IMG(movie.poster_path)} alt={movie.title} fill sizes="300px" priority />
          ) : (
            <div className="no-poster">{movie.title}</div>
          )}
        </div>
        <div>
          <h1>{movie.title}</h1>
          <p className="meta">
            ⭐ {movie.vote_average?.toFixed(1)} · {movie.release_date?.slice(0, 4)}
            {movie.runtime ? ` · ${movie.runtime} min` : ""}
          </p>
          <div className="genre-list">
            {movie.genres?.map((g) => (
              <span key={g.id} className="chip static">{g.name}</span>
            ))}
          </div>
          <p className="overview">{movie.overview}</p>
          <FavoriteButton movie={favData} />
        </div>
      </div>
    </div>
  );
}
