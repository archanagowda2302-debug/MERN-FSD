
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";
import API from "../../services/api";

function ReviewRequest() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await API.get(`/requests/${id}`);
        setRequest(response.data.data);
        setRemarks(response.data.data.adminComment || "");
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load request.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const handleDecision = async (status) => {
    if (status === "REJECTED" && !remarks.trim()) {
      setError("Please enter a reason for rejection.");
      return;
    }

    if (!window.confirm(`Are you sure you want to ${status.toLowerCase()} this request?`)) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      await API.patch(`/requests/${id}/status`, {
        status,
        adminComment: remarks,
      });

      alert(`Request ${status.toLowerCase()} successfully!`);
      navigate("/admin/requests");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update request.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading request...</p>;

  if (error && !request) return <div className="error-message">{error}</div>;

  if (!request) return <p>Request not found.</p>;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Review Loan Request</h1>
          <p className="page-subtitle">Request ID: {request._id}</p>
        </div>

        <Link to="/admin/requests" className="primary-link">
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
            <label>Applicant</label>
            <p>{request.user?.name}</p>
          </div>

          <div>
            <label>Email</label>
            <p>{request.user?.email}</p>
          </div>

          <div>
            <label>Loan Amount</label>
            <p>₹{request.amount.toLocaleString("en-IN")}</p>
          </div>

          <div>
            <label>Duration</label>
            <p>{request.duration} months</p>
          </div>

          <div className="details-full">
            <label>Purpose</label>
            <p>{request.purpose}</p>
          </div>
        </div>

        <div className="review-section">
          <label>Admin Remarks</label>

          <textarea
            rows="4"
            placeholder="Enter remarks or rejection reason..."
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            disabled={request.status !== "PENDING"}
          />

          {error && <div className="error-message">{error}</div>}

          {request.status === "PENDING" ? (
            <div className="review-actions">
              <button
                className="approve-btn"
                disabled={saving}
                onClick={() => handleDecision("APPROVED")}
              >
                <CheckCircle size={18} />
                {saving ? "Processing..." : "Approve"}
              </button>

              <button
                className="reject-btn"
                disabled={saving}
                onClick={() => handleDecision("REJECTED")}
              >
                <XCircle size={18} />
                {saving ? "Processing..." : "Reject"}
              </button>
            </div>
          ) : (
            <p>This request has already been reviewed.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReviewRequest;
