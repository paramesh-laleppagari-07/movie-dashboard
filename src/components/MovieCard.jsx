import React from "react";
import { Link } from "react-router-dom";
import "../styles/components/MovieCard.css";

export default function MovieCard({ movie, onWatchTrailer }) {
  return (
    <div className="movie-card">
      <img src={movie.posterUrl} alt={movie.title} className="movie-thumb" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.genre} | {movie.releaseYear} | ⭐ {movie.rating}</p>
        <div className="movie-buttons">
          {movie.trailerUrl && onWatchTrailer && (
            <button
              className="watch-btn"
              onClick={() => onWatchTrailer(movie.trailerUrl)}
            >
              ▶ Watch Trailer
            </button>
          )}
          <Link to={`/movie/${movie.id}`} className="view-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
