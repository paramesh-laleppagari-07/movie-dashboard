import React, { useEffect, useState } from 'react';
import HeroCarousel from '../components/HeroCarousel';
import MovieTable from '../components/MovieTable';
import FiltersBar from '../components/FiltersBar';
import SearchInput from '../components/SearchInput';
import { useMovies } from '../context/MoviesContext';
import '../styles/pages.css';
import '../styles/pages/Home.css';

export default function Home() {
  const { movies, loadMovies, loading } = useMovies();
  const [filters, setFilters] = useState({});
  const [query, setQuery] = useState('');
  const [trailerUrl, setTrailerUrl] = useState(null);

  useEffect(() => {
    const params = { ...filters };
    if (query) params.title_like = query;
    loadMovies(params);
  }, [filters, query]);

  const handleWatchTrailer = (url) => {
    setTrailerUrl(url);
  };

  const handleCloseTrailer = () => {
    setTrailerUrl(null);
  };

  // Split movies into sections
  const latestMovies = movies.slice(0, 6);
  const favoriteMovies = movies.filter(m => m.isFavorite);
  const watchLaterMovies = movies.filter(m => m.watchLater);
  const historyMovies = movies.filter(m => m.history);

  return (
    <div className="home-page">

      <HeroCarousel onWatchTrailer={handleWatchTrailer} />

      <div className="controls">
        <SearchInput value={query} onChange={setQuery} />
        <FiltersBar onChange={setFilters} />
      </div>

      {trailerUrl && (
        <div className="trailer-modal">
          <div className="trailer-overlay" onClick={handleCloseTrailer}></div>
          <div className="trailer-content">
            <iframe
              src={trailerUrl}
              title="Trailer"
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <button className="close-btn" onClick={handleCloseTrailer}>✖</button>
          </div>
        </div>
      )}

      <section className="movie-section">
        <h2>Latest Movies</h2>
        <MovieTable movies={latestMovies} loading={loading} />
      </section>

      {favoriteMovies.length > 0 && (
        <section className="movie-section">
          <h2>Favorites</h2>
          <MovieTable movies={favoriteMovies} loading={loading} />
        </section>
      )}

      {watchLaterMovies.length > 0 && (
        <section className="movie-section">
          <h2>Watch Later</h2>
          <MovieTable movies={watchLaterMovies} loading={loading} />
        </section>
      )}

      {historyMovies.length > 0 && (
        <section className="movie-section">
          <h2>Watch History</h2>
          <MovieTable movies={historyMovies} loading={loading} />
        </section>
      )}
    </div>
  );
}
