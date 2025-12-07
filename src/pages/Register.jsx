import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/pages.css";
import "../styles/pages/Login.css";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    favMovie: "",
    favGenre: "",
    favActor: "",
    favDirector: "",
    about: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    register(form);
    navigate("/profile");
  };

  return (
    <div className="form-container">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />

        <input type="email" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />

        <input type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />

        <input type="number" placeholder="Age"
          onChange={(e) => setForm({ ...form, age: e.target.value })} required />

        <select onChange={(e) => setForm({ ...form, gender: e.target.value })} required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input type="text" placeholder="Favorite Movie"
          onChange={(e) => setForm({ ...form, favMovie: e.target.value })} />

        <input type="text" placeholder="Favorite Genre"
          onChange={(e) => setForm({ ...form, favGenre: e.target.value })} />

        <input type="text" placeholder="Favorite Actor"
          onChange={(e) => setForm({ ...form, favActor: e.target.value })} />

        <input type="text" placeholder="Favorite Director"
          onChange={(e) => setForm({ ...form, favDirector: e.target.value })} />

        <textarea placeholder="Tell something about you"
          onChange={(e) => setForm({ ...form, about: e.target.value })}></textarea>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
