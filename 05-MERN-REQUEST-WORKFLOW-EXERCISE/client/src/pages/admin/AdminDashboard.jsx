
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Files,
  Clock,
  CheckCircle,
  XCircle,
  ShieldCheck,
} from "lucide-react";
import API from "../../services/api";

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await API.get("/requests");
        setRequests(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const stats = [
    {
      title: "Total Requests",
      value: requests.length,
      icon: Files,
    },
    {
      title: "Pending Requests",
      value: requests.filter((r) => r.status === "PENDING").length,
      icon: Clock,
    },
    {
      title: "Approved Requests",
      value: requests.filter((r) => r.status === "APPROVED").length,
      icon: CheckCircle,
    },
    {
      title: "Rejected Requests",
      value: requests.filter((r) => r.status === "REJECTED").length,
      icon: XCircle,
    },
  ];

  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>
      <p className="page-subtitle">
        Monitor and manage all loan applications.
      </p>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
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
            <h2>Administration</h2>

            <Link to="/admin/requests" className="action-card">
              <ShieldCheck size={25} />
              <div>
                <h3>Manage Loan Requests</h3>
                <p>Review, approve or reject user applications.</p>
              </div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
