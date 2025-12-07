import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as MoviesAPI from "../api/movies";
import "../styles/pages/AddEditMovie.css";

export default function MovieFormModal({ existingMovie, onClose }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movieData, setMovieData] = useState({
    title: "",
    genre: "",
    rating: "",
    releaseYear: "",
    description: "",
    posterUrl: "",
    trailerUrl: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingMovie) {
      setMovieData({
        title: existingMovie.title || "",
        genre: existingMovie.genre || "",
        rating: existingMovie.rating || "",
        releaseYear: existingMovie.releaseYear || "",
        description: existingMovie.description || "",
        posterUrl: existingMovie.posterUrl || "",
        trailerUrl: existingMovie.trailerUrl || "",
      });
    }
  }, [existingMovie]);

  const handleChange = (e) => {
    setMovieData({ ...movieData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        await MoviesAPI.updateMovie(id, movieData);
      } else {
        await MoviesAPI.addMovie(movieData);
      }
      onClose();
      navigate("/movies-dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{id ? "Edit Movie" : "Add Movie"}</h3>

        <form className="form-grid" onSubmit={handleSubmit}>
          <input name="title" value={movieData.title} onChange={handleChange} placeholder="Movie Title" required />
          <input name="genre" value={movieData.genre} onChange={handleChange} placeholder="Genre" required />
          <input name="rating" value={movieData.rating} onChange={handleChange} placeholder="Rating" required />
          <input name="releaseYear" value={movieData.releaseYear} onChange={handleChange} placeholder="Release Year" required />
          <textarea name="description" value={movieData.description} onChange={handleChange} placeholder="Description" required />
          <input name="posterUrl" value={movieData.posterUrl} onChange={handleChange} placeholder="Poster URL" required />
          <input name="trailerUrl" value={movieData.trailerUrl} onChange={handleChange} placeholder="Trailer URL" required />

          <div className="form-actions">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{loading ? "Saving..." : id ? "Update Movie" : "Add Movie"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
