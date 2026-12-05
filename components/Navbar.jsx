"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { selectFavoritesCount } from "@/lib/features/favoritesSlice";
import { selectTheme, toggleTheme } from "@/lib/features/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const count = useSelector(selectFavoritesCount);
  const mode = useSelector(selectTheme);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="logo">🎬 Cine-Stream</Link>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/favorites">
            Favorites <span className="badge">{count}</span>
          </Link>
          <button
            className="theme-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark/light theme"
          >
            {mode === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
