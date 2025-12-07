import React from "react";
import MovieCard from "./MovieCard";
import "../styles/components/MovieTable.css";

export default function MovieTable({ movies = [], loading, onWatchTrailer }) {
  if (loading) return <div className="loading">Loading movies...</div>;
  if (!movies.length) return <div className="muted">No movies found.</div>;

  return (
    <div className="movie-table">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onWatchTrailer={onWatchTrailer}
        />
      ))}
    </div>
  );
}
