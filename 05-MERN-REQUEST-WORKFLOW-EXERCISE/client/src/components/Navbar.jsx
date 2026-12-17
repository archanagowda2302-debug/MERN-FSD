
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        RequestFlow
      </Link>

      <div className="navbar-right">
        {user && (
          <>
            <span className="navbar-user">
              {user.name} ({user.role})
            </span>

            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={17} />
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
