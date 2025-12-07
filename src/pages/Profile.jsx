import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/pages.css";
import "../styles/pages/Profile.css";

export default function Profile() {
  const { user, logout, updateProfile } = useContext(AuthContext);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [saveMessage, setSaveMessage] = useState("");

  // Initialize form when user changes
  useEffect(() => {
    if (user) setForm(user);
  }, [user]);

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-card">
          <h2>No Profile Found</h2>
          <p>Please login first.</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateProfile(form); // ✅ update context
    setSaveMessage("Profile updated successfully!");
    setTimeout(() => {
      setSaveMessage("");
      setEditMode(false);
    }, 1500);
  };

  return (
    <div className="profile-page">
      <div className="profile-card center-card colorful-card">

        {saveMessage && <p className="save-message">{saveMessage}</p>}

        {!editMode ? (
          <>
            <h2 className="profile-name">{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Favorite Genre:</strong> {user.favoriteGenre || "Not set"}</p>

            <div className="profile-buttons">
              <button className="btn-primary" onClick={() => setEditMode(true)}>Edit</button>
              <button className="btn-secondary" onClick={logout}>Logout</button>
            </div>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name || ""}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email || ""}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="number"
              placeholder="Age"
              value={form.age || ""}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
            <select
              value={form.gender || ""}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <input
              type="text"
              placeholder="Favorite Genre"
              value={form.favoriteGenre || ""}
              onChange={(e) => setForm({ ...form, favoriteGenre: e.target.value })}
            />

            <div className="profile-buttons">
              <button className="btn-primary" onClick={handleSave}>Save</button>
              <button className="btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
