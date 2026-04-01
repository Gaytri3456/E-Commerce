import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }} className="text-light pt-5 mt-5">
      <div className="container">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold mb-3">🛍️ My<span style={{ color: '#6c63ff' }}>Shop</span></h4>
            <p className="text-white-50 mb-3">Your one-stop destination for quality products at unbeatable prices. Shop smart, live better.</p>
            <div className="d-flex gap-2">
              {['f', 'in', 'tw', 'yt'].map((s) => (
                <a key={s} href="#" className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center text-white" style={{ width: 36, height: 36, background: 'rgba(108,99,255,0.3)', border: '1px solid rgba(108,99,255,0.5)' }}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3 text-white">Quick Links</h6>
            <ul className="list-unstyled">
              {[['/', 'Home'], ['/Shop', 'Shop'], ['/Categories', 'Categories'], ['/Contact', 'Contact']].map(([path, label]) => (
                <li key={path} className="mb-2">
                  <Link to={path} className="text-white-50 text-decoration-none hover-white" style={{ transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'white'}
                    onMouseLeave={e => e.target.style.color = ''}>
                    → {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3 text-white">Support</h6>
            <ul className="list-unstyled">
              {['FAQs', 'Returns', 'Shipping', 'Privacy Policy', 'Terms'].map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none"
                    onMouseEnter={e => e.target.style.color = 'white'}
                    onMouseLeave={e => e.target.style.color = ''}>
                    → {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-bold mb-3 text-white">Stay Updated</h6>
            <p className="text-white-50 mb-3">Subscribe for exclusive deals and new arrivals.</p>
            <div className="input-group">
              <input type="email" className="form-control border-0 bg-white bg-opacity-10 text-white" placeholder="Enter your email" style={{ borderRadius: '50px 0 0 50px' }} />
              <button className="btn px-4 fw-semibold" style={{ background: '#6c63ff', color: 'white', borderRadius: '0 50px 50px 0' }}>
                Subscribe
              </button>
            </div>
            <div className="mt-3 d-flex gap-3">
              <div className="text-center">
                <div className="fw-bold text-white">10K+</div>
                <div className="text-white-50" style={{ fontSize: '0.75rem' }}>Customers</div>
              </div>
              <div className="text-center">
                <div className="fw-bold text-white">500+</div>
                <div className="text-white-50" style={{ fontSize: '0.75rem' }}>Products</div>
              </div>
              <div className="text-center">
                <div className="fw-bold text-white">4.9★</div>
                <div className="text-white-50" style={{ fontSize: '0.75rem' }}>Rating</div>
              </div>
            </div>
          </div>

        </div>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} className="mt-4" />
        <div className="d-flex flex-wrap justify-content-between align-items-center py-3">
          <p className="mb-0 text-white-50">© {new Date().getFullYear()} MyShop. All rights reserved.</p>
          <p className="mb-0 text-white-50">Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  );
}
