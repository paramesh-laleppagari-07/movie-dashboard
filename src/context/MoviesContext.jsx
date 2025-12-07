import React, { createContext, useContext, useEffect, useState } from 'react'
import * as MoviesAPI from '../api/movies'
import "../styles/context.css";


const MoviesContext = createContext()
export function useMovies() { return useContext(MoviesContext) }

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function loadMovies(filters = {}) {
    setLoading(true)
    try {
      const data = await MoviesAPI.fetchMovies(filters)
      setMovies(data)
      setError(null)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadMovies() }, [])

  return (
    <MoviesContext.Provider value={{ movies, setMovies, loadMovies, loading, error }}>
      {children}
    </MoviesContext.Provider>
  )
}
