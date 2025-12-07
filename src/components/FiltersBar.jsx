import React, { useState } from 'react';
import "../styles/components/FilterBar.css";

export default function FiltersBar({ onChange }) {
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [minRating, setMinRating] = useState('');

  const applyFilters = () => {
    const filters = {};
    if (genre) filters.genre_like = genre;
    if (year) filters.releaseYear = year;
    if (minRating) filters.rating_gte = minRating;
    if (onChange) onChange(filters);
  }

  return (
    <div className="filters-bar">
      <input 
        placeholder="Genre" 
        value={genre} 
        onChange={e => setGenre(e.target.value)} 
      />
      <input 
        placeholder="Year" 
        value={year} 
        onChange={e => setYear(e.target.value)} 
      />
      <input 
        placeholder="Min Rating" 
        value={minRating} 
        onChange={e => setMinRating(e.target.value)} 
      />
      <button className="btn-apply" onClick={applyFilters}>Apply</button>
    </div>
  );
}
