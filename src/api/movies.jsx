// src/api/movies.js
import axios from "axios";

const API_URL = "https://692af5a37615a15ff24e40a5.mockapi.io/api/v1/movies";

// Convert API → Frontend format
function mapMovie(m) {
  return {
    id: m.id,
    title: m.title,
    posterUrl: m.poster,
    releaseYear: m.year,
    trailerUrl: m.trailer,
    rating: m.rating,
    genre: m.genre || "Unknown",
    description: m.description || "No description available.",
    durationMin: m.duration || null,
  };
}

// -----------------------------
// FETCH ALL MOVIES
// -----------------------------
export async function fetchMovies() {
  try {
    const res = await axios.get(API_URL);
    return res.data.map(mapMovie);
  } catch (err) {
    console.error("API ERROR:", err);
    return [];
  }
}

// -----------------------------
// FETCH SINGLE MOVIE
// -----------------------------
export async function fetchMovie(id) {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return mapMovie(res.data);
  } catch (err) {
    console.error("API Error fetching movie:", err);
    return null;
  }
}

// -----------------------------
// DELETE MOVIE
// -----------------------------
export async function deleteMovie(id) {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (err) {
    console.error("Error deleting movie:", err);
  }
}

// -----------------------------
// ADD NEW MOVIE
// -----------------------------
export async function addMovie(movie) {
  try {
    const payload = {
      title: movie.title,
      poster: movie.posterUrl,      // FIXED
      year: movie.releaseYear,      // FIXED
      trailer: movie.trailerUrl,    // FIXED
      rating: movie.rating,
      genre: movie.genre,
      description: movie.description,
      duration: movie.durationMin,
    };

    const res = await axios.post(API_URL, payload);
    return mapMovie(res.data);
  } catch (err) {
    console.error("Error adding movie:", err);
    return null;
  }
}

// -----------------------------
// UPDATE MOVIE
// -----------------------------
export async function updateMovie(id, movie) {
  try {
    const payload = {
      title: movie.title,
      poster: movie.posterUrl,      // FIXED
      year: movie.releaseYear,      // FIXED
      trailer: movie.trailerUrl,    // FIXED
      rating: movie.rating,
      genre: movie.genre,
      description: movie.description,
      duration: movie.durationMin,
    };

    const res = await axios.put(`${API_URL}/${id}`, payload);
    return mapMovie(res.data);
  } catch (err) {
    console.error("Error updating movie:", err);
    return null;
  }
}
