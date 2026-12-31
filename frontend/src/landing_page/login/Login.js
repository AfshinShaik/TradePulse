
import React, { useState } from "react";
import axios from "axios";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/login`,
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        window.location.href = process.env.REACT_APP_DASHBOARD_URL;
      } else {
        setError(res.data.message || "Login failed. Please try again.");
      }

    } catch (err) {
      console.log("Login error:", err);
      setError(
        err.response?.data?.message || err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5 border rounded p-4 shadow-sm bg-white">

          <h2 className="mb-3 text-center">Welcome Back!</h2>

          <p className="text-muted text-center mb-4">
            Login to access your TradePulse dashboard
          </p>

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fs-5"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>
          <p className="text-center mt-3">
  Don't have an account? <a href="/signup">Sign up</a>
</p>

        </div>
      </div>
    </div>
  );
}

export default Login;
