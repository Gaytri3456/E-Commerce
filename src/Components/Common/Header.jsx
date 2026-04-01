import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [cartCount] = useState(0);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', boxShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          🛍️ My<span style={{ color: '#6c63ff' }}>Shop</span>
        </Link>

        {/* Mobile Toggle */}
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Search */}
          <form className="d-flex mx-auto" style={{ width: '35%' }}>
            <div className="input-group">
              <input className="form-control border-0 bg-white bg-opacity-10 text-white" type="search" placeholder="Search products..." style={{ borderRadius: '50px 0 0 50px' }} />
              <button className="btn px-3" type="submit" style={{ background: '#6c63ff', borderRadius: '0 50px 50px 0' }}>
                🔍
              </button>
            </div>
          </form>

          {/* Nav Links */}
          <ul className="navbar-nav ms-auto align-items-center gap-1">
            {[['/', 'Home'], ['/Shop', 'Shop'], ['/Categories', 'Categories'], ['/Contact', 'Contact']].map(([path, label]) => (
              <li className="nav-item" key={path}>
                <Link
                  to={path}
                  className={`nav-link px-3 py-2 rounded-pill fw-medium ${isActive(path) ? 'text-white' : 'text-white-50'}`}
                  style={isActive(path) ? { background: 'rgba(108,99,255,0.3)' } : {}}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div className="d-flex align-items-center ms-3 gap-2">
            <Link to="/Login" className="btn btn-sm btn-outline-light rounded-pill px-3">Login</Link>
            <Link to="/SignUp" className="btn btn-sm rounded-pill px-3 text-white fw-semibold" style={{ background: '#6c63ff' }}>Sign Up</Link>
            <button className="btn btn-sm btn-outline-light rounded-circle position-relative" style={{ width: 38, height: 38 }}>
              🛒
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
