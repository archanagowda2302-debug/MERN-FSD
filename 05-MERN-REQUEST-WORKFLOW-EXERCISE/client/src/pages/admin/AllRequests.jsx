
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import API from "../../services/api";

function AllRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await API.get("/requests");
        setRequests(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  if (loading) return <p>Loading all requests...</p>;

  return (
    <div className="page-container">
      <h1>All Loan Requests</h1>
      <p className="page-subtitle">
        Review and manage applications from users.
      </p>

      {error && <div className="error-message">{error}</div>}

      <div className="table-container">
        <table className="request-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Email</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request._id}>
                <td>{request.user?.name || "Unknown"}</td>
                <td>{request.user?.email || "—"}</td>
                <td>{request.loanType}</td>
                <td>₹{request.amount?.toLocaleString("en-IN")}</td>
                <td>
                  <span className={`status ${request.status.toLowerCase()}`}>
                    {request.status}
                  </span>
                </td>
                <td>
                  {new Date(request.createdAt).toLocaleDateString("en-IN")}
                </td>
                <td>
                  <Link
                    to={`/admin/requests/${request._id}`}
                    className="view-link"
                  >
                    <Eye size={17} /> View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {requests.length === 0 && <p>No loan requests available.</p>}
    </div>
  );
}

export default AllRequests;
