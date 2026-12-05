import { getGenres, getPopularMovies } from "@/lib/tmdb";
import Sidebar from "@/components/Sidebar";
import MovieGrid from "@/components/MovieGrid";

export const metadata = {
  title: "Popular Movies",
  description: "Browse and filter popular movies with Redux-powered filters.",
};

// Server Component: data is fetched on the server (SSR from Sprint 09),
// then the client components filter it using the Redux store.
export default async function HomePage() {
  const [movies, genres] = await Promise.all([getPopularMovies(), getGenres()]);

  return (
    <div className="layout">
      <Sidebar genres={genres} />
      <div>
        <h1 className="page-title">Popular Movies</h1>
        <MovieGrid movies={movies} />
      </div>
    </div>
  );
}
