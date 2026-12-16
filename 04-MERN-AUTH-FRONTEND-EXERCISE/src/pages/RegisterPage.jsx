
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateRegister } from "../utils/validators";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    const validationErrors = validateRegister(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await register(form);

      navigate("/login", {
        replace: true,
        state: {
          message: "Registration successful. Please log in."
        }
      });
    } catch (error) {
      if (error.response) {
        const data = error.response.data;

        setMessage(data.message || "Registration failed");

        if (error.response.status === 400 && data.errors) {
          setErrors((prev) => ({
            ...prev,
            backend: data.errors
          }));
        }
      } else {
        setMessage("Cannot reach the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        {message && <p className="message">{message}</p>}

        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
        />
        {errors.password && (
          <p className="error">{errors.password}</p>
        )}

        <label>Age</label>
        <input
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          placeholder="Enter age"
        />
        {errors.age && <p className="error">{errors.age}</p>}

        {errors.backend && (
          <ul className="error">
            {errors.backend.map((item, index) => (
              <li key={index}>
                {typeof item === "string"
                  ? item
                  : item.message || JSON.stringify(item)}
              </li>
            ))}
          </ul>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Register"}
        </button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
