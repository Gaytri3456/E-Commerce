import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword)
      return setStatus({ type: "danger", msg: "❌ Passwords do not match!" });
    if (formData.password.length < 6)
      return setStatus({ type: "danger", msg: "❌ Password must be at least 6 characters." });

    setLoading(true);
    setStatus({ type: "", msg: "" });
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setStatus({ type: "success", msg: `Account created! Welcome, ${data.user.name}! 🎉` });
        setTimeout(() => navigate("/"), 1200);
      } else {
        setStatus({ type: "danger", msg: data.message || "Registration failed." });
      }
    } catch {
      setStatus({ type: "danger", msg: "⚠️ Server offline. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  const strength = formData.password.length === 0 ? 0 : formData.password.length < 6 ? 1 : formData.password.length < 10 ? 2 : 3;
  const strengthLabel = ['', 'Weak', 'Medium', 'Strong'];
  const strengthColor = ['', 'danger', 'warning', 'success'];

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="auth-card card p-4 p-md-5">

              <div className="text-center mb-4">
                <div style={{ fontSize: '2.5rem' }}>🛍️</div>
                <h3 className="fw-bold mt-2">Create Account</h3>
                <p className="text-muted">Join MyShop and start shopping today</p>
              </div>

              {status.msg && (
                <div className={`alert alert-${status.type} rounded-3 py-2`}>{status.msg}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input type="text" className="form-control rounded-3 py-2" name="name"
                    placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input type="email" className="form-control rounded-3 py-2" name="email"
                    placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="mb-1">
                  <label className="form-label fw-semibold">Password</label>
                  <div className="input-group">
                    <input type={showPass ? "text" : "password"} className="form-control rounded-start-3 py-2"
                      name="password" placeholder="Min. 6 characters" value={formData.password} onChange={handleChange} required />
                    <button type="button" className="btn btn-outline-secondary rounded-end-3"
                      onClick={() => setShowPass(!showPass)}>
                      {showPass ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                {formData.password && (
                  <div className="mb-3">
                    <div className="progress" style={{ height: 4 }}>
                      <div className={`progress-bar bg-${strengthColor[strength]}`} style={{ width: `${strength * 33}%` }} />
                    </div>
                    <small className={`text-${strengthColor[strength]}`}>{strengthLabel[strength]} password</small>
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <input type="password" className="form-control rounded-3 py-2" name="confirmPassword"
                    placeholder="Repeat password" value={formData.confirmPassword} onChange={handleChange} required />
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input" type="checkbox" id="terms" required />
                  <label className="form-check-label text-muted" htmlFor="terms">
                    I agree to the <a href="#" style={{ color: '#6c63ff' }}>Terms & Conditions</a>
                  </label>
                </div>

                <button type="submit" disabled={loading}
                  className="btn btn-lg w-100 rounded-3 fw-bold text-white py-3 mb-3"
                  style={{ background: loading ? '#aaa' : 'linear-gradient(135deg, #6c63ff, #5a52d5)' }}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating account...</> : "Create Account 🚀"}
                </button>
              </form>

              <p className="text-center text-muted mb-0">
                Already have an account?{" "}
                <Link to="/Login" className="fw-bold text-decoration-none" style={{ color: '#6c63ff' }}>
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
