import React from 'react'
import "../styles/components/Pagination.css";

export default function Pagination({ page, total, onPage }) {
  const pages = Math.ceil(total / 10)
  return (
    <div className="pagination">
      {Array.from({ length: pages }).map((_, i) => (
        <button key={i} className={i+1===page ? 'active' : ''} onClick={() => onPage(i+1)}>{i+1}</button>
      ))}
    </div>
  )
}
