
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FilePlus,
  Files,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <h3>MENU</h3>

      {user?.role === "user" && (
        <>
          <NavLink to="/user/dashboard" className="sidebar-link">
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/user/create-request" className="sidebar-link">
            <FilePlus size={19} />
            Create Request
          </NavLink>

          <NavLink to="/user/my-requests" className="sidebar-link">
            <Files size={19} />
            My Requests
          </NavLink>
        </>
      )}

      {user?.role === "admin" && (
        <>
          <NavLink to="/admin/dashboard" className="sidebar-link">
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/requests" className="sidebar-link">
            <ShieldCheck size={19} />
            Manage Requests
          </NavLink>
        </>
      )}
    </aside>
  );
}

export default Sidebar;
