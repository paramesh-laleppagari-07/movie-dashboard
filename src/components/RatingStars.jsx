import React from 'react'
import "../styles/components/RatingStars.css";

export default function RatingStars({ rating }) {
  const full = Math.round(rating)
  return (
    <div className="stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full/2 ? 'filled' : ''}>★</span>
      ))}
    </div>
  )
}
