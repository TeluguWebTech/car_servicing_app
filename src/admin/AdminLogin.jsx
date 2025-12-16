import React, { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import "./Admin.css";

const AdminLogin = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    if (username === "admin" && password === "admin123") {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid admin credentials");
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
  };

  if (loggedIn) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return (
    <div className="admin-login">
      <form onSubmit={handleLogin} className="admin-card">
        <h2>Admin Login</h2>

        <input name="username" placeholder="Username" required />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default AdminLogin;
