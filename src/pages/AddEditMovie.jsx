import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieFormModal from "../components/MovieFormModal";
import * as MoviesAPI from "../api/movies";
import "../styles/pages/AddEditMovie.css";

export default function AddEditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [existingMovie, setExistingMovie] = useState(null);

  useEffect(() => {
    if (!id) return;

    const loadMovie = async () => {
      try {
        const movie = await MoviesAPI.fetchMovie(id);
        setExistingMovie(movie); // <-- pass to modal
      } catch (error) {
        console.error(error);
      }
    };

    loadMovie();
  }, [id]);

  return (
    <div className="add-movie-container">
      <MovieFormModal
        existingMovie={existingMovie}
        onClose={() => navigate("/movies-dashboard")}
      />
    </div>
  );
}
