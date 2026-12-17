
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../../services/api";

function RequestDetails() {
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await API.get(`/requests/${id}`);
        setRequest(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to fetch request.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  if (loading) return <p>Loading request details...</p>;

  if (error) return <div className="error-message">{error}</div>;

  if (!request) return <p>Request not found.</p>;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Request Details</h1>
          <p className="page-subtitle">
            Request ID: {request._id}
          </p>
        </div>

        <Link to="/user/my-requests" className="primary-link">
          Back to Requests
        </Link>
      </div>

      <div className="details-card">
        <div className="details-header">
          <h2>{request.loanType}</h2>
          <span className={`status ${request.status.toLowerCase()}`}>
            {request.status}
          </span>
        </div>

        <div className="details-grid">
          <div>
            <label>Loan Amount</label>
            <p>₹{request.amount.toLocaleString("en-IN")}</p>
          </div>

          <div>
            <label>Duration</label>
            <p>{request.duration} months</p>
          </div>

          <div>
            <label>Created Date</label>
            <p>{new Date(request.createdAt).toLocaleDateString("en-IN")}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(request.updatedAt).toLocaleDateString("en-IN")}</p>
          </div>

          <div className="details-full">
            <label>Purpose</label>
            <p>{request.purpose}</p>
          </div>

          {request.adminComment && (
            <div className="details-full">
              <label>Admin Remarks</label>
              <p>{request.adminComment}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RequestDetails;
