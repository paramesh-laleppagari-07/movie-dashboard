import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/components/Navbar.css";

export default function Navbar({ onSearch }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && onSearch) onSearch(query);
  };

  return (
    <nav className="navbar">
      {/* LEFT SECTION */}
      <div className="nav-left">
        <Link to="/" className="logo">
          <span className="logo-main">Movie</span>
          <span className="logo-x">X</span>
        </Link>

        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/movies-dashboard" className="nav-link">
          Movies
        </Link>
        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>

      {/* CENTER - SEARCH */}
      <div className="nav-center">
        <input
          type="text"
          placeholder="Search by name, year, genre..."
          className="nav-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="nav-right">
        {!user ? (
          <div className="auth-btns">
            <Link to="/login" className="btn-login">
              Login
            </Link>
            <Link to="/register" className="btn-register">
               Register
            </Link>
          </div>
        ) : (
          <div className="profile-section">
            <Link to="/profile" className="profile-mini">
              <span>{user.name.split(" ")[0]} </span>
            </Link>
            <button onClick={handleLogout} className="btn-logout-small">
              Logout
            </button>
          </div>
        )}
      </div>

      {/* MOBILE MENU */}
      <div className="nav-toggle" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {open && (
        <div className="nav-mobile">
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link to="/movies-dashboard" onClick={() => setOpen(false)}>
            Movies Dashboard
          </Link>
          <Link to="/favorites" onClick={() => setOpen(false)}>
            Favorites
          </Link>

          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>
                Login
              </Link> <br />
              <Link to="/register" onClick={() => setOpen(false)}>
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile" onClick={() => setOpen(false)}>
                Profile
              </Link>
              <br />
              <button onClick={handleLogout} className="btn-mobile-logout">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
