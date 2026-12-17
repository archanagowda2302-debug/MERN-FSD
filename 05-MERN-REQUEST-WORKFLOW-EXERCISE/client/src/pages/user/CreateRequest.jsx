
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function CreateRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    loanType: "Personal Loan",
    amount: "",
    duration: "",
    purpose: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (status) => {
    setError("");

    if (
      !formData.loanType ||
      !formData.amount ||
      !formData.duration ||
      !formData.purpose.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(formData.amount) <= 0 || Number(formData.duration) <= 0) {
      setError("Amount and duration must be greater than zero.");
      return;
    }

    setLoading(true);

    try {
      await API.post("/requests", {
        ...formData,
        amount: Number(formData.amount),
        duration: Number(formData.duration),
        status,
      });

      alert(
        status === "DRAFT"
          ? "Draft saved successfully!"
          : "Loan request submitted successfully!"
      );

      navigate("/user/my-requests");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Create Loan Request</h1>
      <p className="page-subtitle">
        Enter your loan details below.
      </p>

      <form
        className="request-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit("PENDING");
        }}
      >
        {error && <div className="error-message">{error}</div>}

        <label>Loan Type</label>
        <select
          name="loanType"
          value={formData.loanType}
          onChange={handleChange}
        >
          <option>Personal Loan</option>
          <option>Education Loan</option>
          <option>Home Loan</option>
          <option>Vehicle Loan</option>
          <option>Business Loan</option>
        </select>

        <label>Loan Amount (₹)</label>
        <input
          type="number"
          name="amount"
          min="1"
          placeholder="Enter loan amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <label>Duration (Months)</label>
        <input
          type="number"
          name="duration"
          min="1"
          placeholder="Enter duration"
          value={formData.duration}
          onChange={handleChange}
          required
        />

        <label>Purpose</label>
        <textarea
          name="purpose"
          rows="5"
          placeholder="Explain why you need this loan"
          value={formData.purpose}
          onChange={handleChange}
          required
        />

        <div className="form-actions">
          <button
            type="button"
            className="draft-btn"
            disabled={loading}
            onClick={() => handleSubmit("DRAFT")}
          >
            {loading ? "Saving..." : "Save as Draft"}
          </button>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateRequest;
