import React from 'react'
import "../styles/components/ConfirmDialog.css";


export default function ConfirmDialog({ message = 'Are you sure?', onConfirm, onCancel }) {
  return (
    <div className="confirm">
      <div className="confirm-box">
        <p>{message}</p>
        <div className="confirm-actions">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}
