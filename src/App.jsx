import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";
import { MoviesProvider } from "./context/MoviesContext";
import ProtectedRoute from "./context/ProtectedRoute";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import AddEditMovie from "./pages/AddEditMovie";
import MovieDetails from "./pages/MovieDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import MoviesDashboard from "./pages/MoviesDashboard";

import "./styles/components.css";
import "./styles/pages.css";
import "./styles/context.css";

export default function App() {
  return (
    <AuthProvider>
      <MoviesProvider>
        <Navbar />
        {/* Toast outside Routes */}
        <ToastContainer position="top-right" autoClose={1500} />

        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/movies-dashboard/*" element={<MoviesDashboard />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* PROTECTED */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add"
            element={
              <ProtectedRoute>
                <AddEditMovie />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute>
                <AddEditMovie />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MoviesProvider>
    </AuthProvider>
  );
}
