import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import * as MoviesAPI from "../api/movies";
import ReactPlayer from "react-player";
import "../styles/pages/MovieDetails.css";

import PlayCircleFilledWhiteIcon from "@mui/icons-material/PlayCircleFilledWhite";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [allMovies, setAllMovies] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await MoviesAPI.fetchMovie(id);
      let all = await MoviesAPI.fetchMovies();
      all = all.sort((a, b) => Number(a.id) - Number(b.id));
      setMovie(res);
      setAllMovies(all);
    }
    load();
  }, [id]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites") || "[]");
    const wl = JSON.parse(localStorage.getItem("watchlater") || "[]");
    setIsFav(favs.includes(id));
    setIsWatchLater(wl.includes(id));
  }, [id]);

  const currentIndex = allMovies.findIndex((m) => String(m.id) === String(id));
  const prevMovie = currentIndex > 0 ? allMovies[currentIndex - 1] : null;
  const nextMovie =
    currentIndex >= 0 && currentIndex < allMovies.length - 1
      ? allMovies[currentIndex + 1]
      : null;

  function toggleFav() {
    let favs = JSON.parse(localStorage.getItem("favourites") || "[]");
    if (favs.includes(id)) {
      favs = favs.filter((i) => i !== id);
      setIsFav(false);
    } else {
      favs.push(id);
      setIsFav(true);
    }
    localStorage.setItem("favourites", JSON.stringify(favs));
  }

  function toggleWatchLater() {
    let wl = JSON.parse(localStorage.getItem("watchlater") || "[]");
    if (wl.includes(id)) {
      wl = wl.filter((i) => i !== id);
      setIsWatchLater(false);
    } else {
      wl.push(id);
      setIsWatchLater(true);
    }
    localStorage.setItem("watchlater", JSON.stringify(wl));
  }

  async function handleDelete() {
    if (window.confirm("Delete this movie?")) {
      await MoviesAPI.deleteMovie(id);
      navigate("/movies-dashboard");
      setMovie(updatedMovie);
    }
  }

  if (!movie) return <div className="loading">Loading...</div>;

  return (
    <div className="details-container">
      <div className="poster-section">
        {prevMovie && (
          <button
            className="arrow-box left"
            onClick={() => navigate(`/movie/${prevMovie.id}`)}
          >
            <ArrowCircleLeftIcon />
          </button>
        )}
        <img src={movie.posterUrl} className="poster-img" alt={movie.title} />
        {nextMovie && (
          <button
            className="arrow-box right"
            onClick={() => navigate(`/movie/${nextMovie.id}`)}
          >
            <ArrowCircleRightIcon />
          </button>
        )}
      </div>

      <div className="details-right">
        <h2 className="movie-title">{movie.title}</h2>
        <p><strong>Genre:</strong> {movie.genre}</p>
        <p><strong>Rating:</strong> ⭐ {movie.rating}</p>
        <p>
          <strong>Release Year:</strong> {movie.releaseYear.length === 2 ? `19${movie.releaseYear}` : movie.releaseYear}
        </p>
        {movie.description && <p className="description">{movie.description}</p>}

        {movie.trailerUrl && (
          <button
            className="btn watch main-trailer-btn"
            onClick={() => setShowTrailer(!showTrailer)}
          >
            <PlayCircleFilledWhiteIcon />
            {showTrailer ? "Hide Trailer" : "Watch Trailer"}
          </button>
        )}

        {showTrailer && movie.trailerUrl && (
          <div className="trailer-box">
            <ReactPlayer url={movie.trailerUrl} controls width="100%" height="260px" />
          </div>
        )}

        <div className="button-row">
          <Link to={`/edit/${id}`} className="btn edit">
            <EditIcon /> Edit
          </Link>
          <button className="btn delete" onClick={handleDelete}>
            <DeleteIcon /> Delete
          </button>
          <button className="btn fav-btn" onClick={toggleFav}>
            {isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            {isFav ? "Favorited" : "Add Favourite"}
          </button>
          <button className="btn wl-btn" onClick={toggleWatchLater}>
            {isWatchLater ? <BookmarkIcon /> : <BookmarkBorderIcon />}
            {isWatchLater ? "Added" : "Watch Later"}
          </button>
        </div>
      </div>
    </div>
  );
}
