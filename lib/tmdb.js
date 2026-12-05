// Server-side TMDB helpers (used only in Server Components).
const BASE = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;

export const IMG = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

// Demo data so the app still runs if TMDB_API_KEY is missing.
const DEMO_GENRES = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Science Fiction" },
  { id: 27, name: "Horror" },
];
const DEMO_MOVIES = [
  { id: 1, title: "Demo Action Movie", vote_average: 7.8, release_date: "2024-05-01", genre_ids: [28], poster_path: null, overview: "Demo movie (add TMDB_API_KEY for real data)." },
  { id: 2, title: "Demo Comedy", vote_average: 6.4, release_date: "2021-08-12", genre_ids: [35], poster_path: null, overview: "Demo movie." },
  { id: 3, title: "Demo Drama", vote_average: 8.3, release_date: "2019-02-20", genre_ids: [18], poster_path: null, overview: "Demo movie." },
  { id: 4, title: "Demo Sci-Fi", vote_average: 7.1, release_date: "2023-11-03", genre_ids: [878, 28], poster_path: null, overview: "Demo movie." },
  { id: 5, title: "Demo Horror", vote_average: 5.9, release_date: "2016-10-31", genre_ids: [27], poster_path: null, overview: "Demo movie." },
  { id: 6, title: "Demo Space Drama", vote_average: 8.6, release_date: "2014-11-07", genre_ids: [18, 878], poster_path: null, overview: "Demo movie." },
];

async function tmdb(path, params = "") {
  const res = await fetch(`${BASE}${path}?api_key=${KEY}&language=en-US${params}`, {
    next: { revalidate: 3600 }, // ISR: refresh data every hour
  });
  if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`);
  return res.json();
}

// Fetch 3 pages (60 movies) so the sidebar filters have enough data to work on.
export async function getPopularMovies() {
  if (!KEY) return DEMO_MOVIES;
  const pages = await Promise.all([1, 2, 3].map((p) => tmdb("/movie/popular", `&page=${p}`)));
  const all = pages.flatMap((p) => p.results);
  // remove duplicates (TMDB sometimes repeats a movie across pages)
  return [...new Map(all.map((m) => [m.id, m])).values()];
}

export async function getGenres() {
  if (!KEY) return DEMO_GENRES;
  const data = await tmdb("/genre/movie/list");
  return data.genres;
}

export async function getMovie(id) {
  if (!KEY) {
    const m = DEMO_MOVIES.find((x) => String(x.id) === String(id));
    return m ? { ...m, genres: DEMO_GENRES.filter((g) => m.genre_ids.includes(g.id)), runtime: 120 } : null;
  }
  try {
    return await tmdb(`/movie/${id}`);
  } catch {
    return null;
  }
}
