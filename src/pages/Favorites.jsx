import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import '../styles/pages.css'
import '../styles/pages/Favorites.css'



export default function Favorites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("favs") || "[]");
      setFavs(stored);
    } catch {
      setFavs([]);
    }
  }, []);

  return (
    <div className="favorites-page">
      <h2>Your Favorites</h2>

      {favs.length === 0 ? (
        <p className="muted">No favorites yet.</p>
      ) : (
        <div className="grid">
          {favs.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </div>
  );
}
