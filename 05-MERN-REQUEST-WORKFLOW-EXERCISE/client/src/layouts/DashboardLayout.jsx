
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div>
      <Navbar />

      <div className="dashboard-container">
        <Sidebar />

        <main className="dashboard-content">
          <h1>Dashboard Layout Test</h1>
          <p>If you can see this, the layout is rendering.</p>

          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
