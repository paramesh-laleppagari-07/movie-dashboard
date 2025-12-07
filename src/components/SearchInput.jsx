import React from 'react';
import "../styles/components/SearchInput.css";

export default function SearchInput({ value, onChange, placeholder = "Search by title or genre..." }) {
  return (
    <input 
      className="search-input" 
      placeholder={placeholder} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
    />
  );
}
