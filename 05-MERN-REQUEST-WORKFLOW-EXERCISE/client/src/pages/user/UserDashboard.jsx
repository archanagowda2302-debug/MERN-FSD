
import { useAuth } from "../../context/AuthContext";
import {
  FilePlus,
  Files,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

function UserDashboard() {
  const { user } = useAuth();

  const stats = [
    { title: "Total Requests", value: 0, icon: Files },
    { title: "Pending Requests", value: 0, icon: Clock },
    { title: "Approved Requests", value: 0, icon: CheckCircle },
    { title: "Rejected Requests", value: 0, icon: XCircle },
  ];

  return (
    <div className="page-container">
      <h1>Welcome, {user?.name}!</h1>
      <p className="page-subtitle">
        Manage and track your loan requests.
      </p>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
              <Icon size={28} />
            </div>
          );
        })}
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>

        <Link to="/user/create-request" className="action-card">
          <FilePlus size={25} />
          <div>
            <h3>Create New Request</h3>
            <p>Submit a new loan request.</p>
          </div>
        </Link>

        <Link to="/user/my-requests" className="action-card">
          <Files size={25} />
          <div>
            <h3>View My Requests</h3>
            <p>Track your submitted requests.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default UserDashboard;
