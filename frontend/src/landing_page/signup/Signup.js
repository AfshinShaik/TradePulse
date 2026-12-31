import React, { useState } from "react";
import axios from "axios";

function Signup() {
     
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
        console.log("API URL:", process.env.REACT_APP_API_URL);
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/signup`, formData ,
        {withCredentials:true}
      );
       console.log("4. Response received:", res.data);
      console.log("API URL:", process.env.REACT_APP_API_URL);
console.log("Submitting form...");
      // Redirect to the Dashboard app after successful signup
      if (res.data.success) {
      window.location.href = process.env.REACT_APP_DASHBOARD_URL;
    } else {
      setError(res.data.message || "Signup failed. Please try again.");
    }
     // window.location.href = process.env.REACT_APP_DASHBOARD_URL;
    } catch (err) {
      
        console.log("5. Request failed:", err);
        console.log("Error response:", err.response?.data);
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
          <h2 className="mb-3 text-center">Open a TradePulse Account</h2>
          <p className="text-muted text-center mb-4">
            Sign up to access your live trading dashboard
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-control"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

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
              {loading ? "Creating Account..." : "Sign up Now"}
            </button>
          </form>
           <p className="text-center mt-3">
  Already have an account? <a href="/login">Login</a>
</p>
        </div>
      </div>
     
    </div>
  );
}

export default Signup;
