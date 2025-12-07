import React, { useEffect, useState } from "react";
import { fetchMovies } from "../api/movies";
import "../styles/pages/MovieDashboard.css";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function MoviesDashboard() {
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [genreFilter, setGenreFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [showYearDropdown, setShowYearDropdown] = useState(false);


  useEffect(() => {
    async function load() {
      const data = await fetchMovies();
      setMovies(data);
      setFiltered(data);
      setLoading(false);
    }
    load();
  }, []);

  // apply filters
  useEffect(() => {
    let result = movies;

    if (genreFilter !== "All") {
      result = result.filter((m) => m.genre === genreFilter);
    }
    if (yearFilter !== "All") {
      result = result.filter(
        (m) => Number(m.releaseYear) === Number(yearFilter)
      );
    }

    setFiltered(result);
  }, [genreFilter, yearFilter, movies]);

  if (loading) return <p>Loading movies...</p>;

  return (
    <div className="dashboard-page">
      {/* ---------- Sidebar ---------- */}
      <aside className="sidebar">
        <h3>Filters</h3>

        {/* Genres */}
        <div className="sidebar-section">
          <h4>Genres</h4>
          <button
            className={genreFilter === "All" ? "active-filter" : ""}
            onClick={() => setGenreFilter("All")}
          >
            All
          </button>

          {Array.from(new Set(movies.map((m) => m.genre))).map((g) => (
            <button
              key={g}
              className={genreFilter === g ? "active-filter" : ""}
              onClick={() => setGenreFilter(g)}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Years 2000–2030 */}
        {/* Years (Toggle Dropdown) */}
        <div className="sidebar-section">
          <h4
            style={{ cursor: "pointer" }}
            onClick={() => setShowYearDropdown((prev) => !prev)}
          >
            Year {showYearDropdown ? "▲" : "▼"}
          </h4>

          {showYearDropdown && (
            <select
              className="year-select"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
            >
              <option value="All">All</option>
              {Array.from({ length: 31 }, (_, i) => 2000 + i).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Favourites placeholder */}
        <div className="sidebar-section">
          <h4>Favourites</h4>
          <p className="coming-soon">Coming Soon</p>
        </div>
      </aside>

      {/* ---------- Content Area ---------- */}
      <div className="content-area">
        {/* Add Movie Button */}
        <div className="add-movie-bar">
          {/* <Link to="/movies/add" className="add-btn">
            <FaPlus /> Add Movie
          </Link> */}
        </div>

        {/* Movie Cards */}
        <div className="movies-grid">
          {filtered.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="movie-thumb"
              />

              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>
                  {movie.genre} | {movie.releaseYear}
                </p>

                <div className="movie-buttons">
                  <a
                    href={movie.trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="watch-btn"
                  >
                    ▶ Watch Trailer
                  </a>

                  <Link to={`/movies/${movie.id}`} className="view-btn">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
