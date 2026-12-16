
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user, logout, reloadProfile } = useAuth();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReload = async () => {
    setLoading(true);
    setMessage("");

    try {
      await reloadProfile();
      setMessage("Profile updated successfully.");
    } catch (error) {
      if (!error.response) {
        setMessage("Cannot reach the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <h3>Loading profile...</h3>;
  }

  return (
    <div className="dashboard">
      <h1>
        {user.role === "ADMIN"
          ? "Admin Dashboard"
          : "Customer Dashboard"}
      </h1>

      <div className="profile-card">
        <h2>My Profile</h2>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <p><strong>Role:</strong> {user.role}</p>

        {message && <p className="message">{message}</p>}

        <button onClick={handleReload} disabled={loading}>
          {loading ? "Loading..." : "Reload Profile"}
        </button>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
