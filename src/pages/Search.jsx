import { useState } from "react";
import '../styles/pages.css'
import '../styles/pages/Search.css'
export default function Search() {
  const [query, setQuery] = useState("");

  return (
    <div className="search-page">
      <h2>Search Movies</h2>

      <input
        type="text"
        placeholder="Search movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p>Your search: {query}</p>
    </div>
  );
}
