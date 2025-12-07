import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import '../styles/pages.css'
import '../styles/pages/Login.css'
export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const res = login(form.email, form.password);
    if (res === "success") navigate("/profile");
    else setError(res);
  };

  return (
    <div className="form-container">
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={submit}>
        <input type="email" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />

        <input type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
