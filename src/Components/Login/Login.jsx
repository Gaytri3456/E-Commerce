import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setStatus({ type: "success", msg: `Welcome back, ${data.user.name}! 🎉` });
        setTimeout(() => navigate("/"), 1200);
      } else {
        setStatus({ type: "danger", msg: data.message || "Login failed." });
      }
    } catch {
      setStatus({ type: "danger", msg: "⚠️ Server offline. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div className="auth-card card p-4 p-md-5">

              <div className="text-center mb-4">
                <div style={{ fontSize: '2.5rem' }}>🛍️</div>
                <h3 className="fw-bold mt-2">Welcome Back</h3>
                <p className="text-muted">Sign in to your MyShop account</p>
              </div>

              {status.msg && (
                <div className={`alert alert-${status.type} rounded-3 py-2`}>{status.msg}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input type="email" className="form-control rounded-3 py-2" name="email"
                    placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <div className="input-group">
                    <input type={showPass ? "text" : "password"} className="form-control rounded-start-3 py-2"
                      name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} required />
                    <button type="button" className="btn btn-outline-secondary rounded-end-3"
                      onClick={() => setShowPass(!showPass)}>
                      {showPass ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="remember" />
                    <label className="form-check-label text-muted" htmlFor="remember">Remember me</label>
                  </div>
                  <a href="#" className="text-decoration-none" style={{ color: '#6c63ff' }}>Forgot password?</a>
                </div>

                <button type="submit" disabled={loading}
                  className="btn btn-lg w-100 rounded-3 fw-bold text-white py-3 mb-3"
                  style={{ background: loading ? '#aaa' : 'linear-gradient(135deg, #6c63ff, #5a52d5)' }}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" />Signing in...</> : "Sign In →"}
                </button>
              </form>

              <div className="auth-divider mb-3"><span>or continue with</span></div>

              <div className="d-flex gap-2 mb-4">
                {['G Google', 'f Facebook'].map(s => (
                  <button key={s} className="btn btn-outline-secondary rounded-3 flex-fill py-2 fw-semibold">
                    {s}
                  </button>
                ))}
              </div>

              <p className="text-center text-muted mb-0">
                Don't have an account?{" "}
                <Link to="/SignUp" className="fw-bold text-decoration-none" style={{ color: '#6c63ff' }}>
                  Sign Up Free
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
