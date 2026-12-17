
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Trash2, Send } from "lucide-react";
import API from "../../services/api";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const response = await API.get("/requests/my");
      setRequests(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (id) => {
    if (!window.confirm("Submit this draft for approval?")) return;

    try {
      await API.post(`/requests/${id}/submit`);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Submission failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;

    try {
      await API.delete(`/requests/${id}`);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete request.");
    }
  };

  if (loading) return <p>Loading your requests...</p>;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>My Requests</h1>
          <p className="page-subtitle">
            View and track your loan applications.
          </p>
        </div>

        <Link to="/user/create-request" className="primary-link">
          + New Request
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {requests.length === 0 ? (
        <div className="empty-state">
          <h3>No requests found</h3>
          <p>Create your first loan request.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="request-table">
            <thead>
              <tr>
                <th>Loan Type</th>
                <th>Amount</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request._id}>
                  <td>{request.loanType}</td>
                  <td>₹{request.amount?.toLocaleString("en-IN")}</td>
                  <td>{request.duration} months</td>
                  <td>
                    <span className={`status ${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </td>
                  <td>
                    {new Date(request.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link
                        to={`/user/requests/${request._id}`}
                        title="View details"
                      >
                        <Eye size={18} />
                      </Link>

                      {request.status === "DRAFT" && (
                        <button
                          onClick={() => handleSubmit(request._id)}
                          title="Submit draft"
                        >
                          <Send size={18} />
                        </button>
                      )}

                      {["DRAFT", "PENDING"].includes(request.status) && (
                        <button
                          onClick={() => handleDelete(request._id)}
                          title="Delete request"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyRequests;
