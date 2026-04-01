import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", msg: "✅ Message sent successfully! We'll get back to you soon." });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "danger", msg: data.message || "Failed to send message." });
      }
    } catch {
      setStatus({ type: "danger", msg: "⚠️ Server offline. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    { icon: "📍", label: "Address", value: "Haldwani, Uttarakhand, India", bg: "#6c63ff" },
    { icon: "📞", label: "Phone", value: "+91 9876543210", bg: "#f5576c" },
    { icon: "📧", label: "Email", value: "support@myshop.com", bg: "#4facfe" },
    { icon: "🕐", label: "Hours", value: "Mon–Sat: 9AM – 6PM", bg: "#43e97b" },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="py-5 text-white text-center" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
        <h1 className="fw-bold mb-2">Contact Us</h1>
        <p className="text-white-50 mb-0">We'd love to hear from you. Send us a message!</p>
      </div>

      <div className="container py-5">
        <div className="row g-5">

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-card card p-4 p-md-5">
              <h4 className="fw-bold mb-1">Send a Message</h4>
              <p className="text-muted mb-4">Fill out the form and we'll respond within 24 hours.</p>

              {status.msg && (
                <div className={`alert alert-${status.type} rounded-3`} role="alert">
                  {status.msg}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input type="text" className="form-control rounded-3 py-2" name="name"
                      placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input type="email" className="form-control rounded-3 py-2" name="email"
                      placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea className="form-control rounded-3" rows="5" name="message"
                      placeholder="Write your message here..." value={formData.message} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <button type="submit" disabled={loading}
                      className="btn btn-lg w-100 rounded-3 fw-bold text-white py-3"
                      style={{ background: loading ? '#aaa' : 'linear-gradient(135deg, #6c63ff, #5a52d5)' }}>
                      {loading ? (
                        <><span className="spinner-border spinner-border-sm me-2" />Sending...</>
                      ) : "Send Message 🚀"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-5">
            <h4 className="fw-bold mb-4">Get in Touch</h4>
            <div className="d-flex flex-column gap-3 mb-4">
              {infoItems.map(({ icon, label, value, bg }) => (
                <div key={label} className="d-flex align-items-center gap-3 p-3 rounded-3 bg-white shadow-sm">
                  <div className="info-icon rounded-3 text-white" style={{ background: bg, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>{label}</div>
                    <div className="fw-semibold">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="p-4 rounded-3 text-white" style={{ background: 'linear-gradient(135deg, #6c63ff, #5a52d5)' }}>
              <h6 className="fw-bold mb-3">Follow Us</h6>
              <div className="d-flex gap-2">
                {[['f', 'Facebook'], ['in', 'Instagram'], ['tw', 'Twitter'], ['yt', 'YouTube']].map(([s, name]) => (
                  <a key={s} href="#" title={name}
                    className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                    style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
