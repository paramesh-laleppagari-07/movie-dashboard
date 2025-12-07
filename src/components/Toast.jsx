import React, { useEffect } from "react";
import "../styles/components/Toast.css";

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, []);

  return <div className="toast">{message}</div>;
}
