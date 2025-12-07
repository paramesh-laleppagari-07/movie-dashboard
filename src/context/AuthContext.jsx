import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();
import "../styles/context.css";


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user if exists
  useEffect(() => {
    const data = localStorage.getItem("movieUser");
    if (data) setUser(JSON.parse(data));
  }, []);

  // Save on change
  useEffect(() => {
    if (user) {
      localStorage.setItem("movieUser", JSON.stringify(user));
    }
  }, [user]);

  const register = (details) => {
    setUser(details);
  };

  const login = (email, password) => {
    const saved = JSON.parse(localStorage.getItem("movieUser"));
    if (!saved) return "No user found";
    if (saved.email !== email || saved.password !== password)
      return "Invalid credentials";

    setUser(saved);
    return "success";
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("movieUser");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
