import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const STATIC_PRODUCTS = [
  { _id: 1, name: "Smartphone", price: 15000, category: "Electronics", rating: 5, image: "https://www.honor.com/content/dam/honor/uk/blog/2024/5-things-a-smartphone-can-do/imgs-01.jpg" },
  { _id: 2, name: "Headphones", price: 2000, category: "Electronics", rating: 4, image: "https://www.leafstudios.in/cdn/shop/files/1_1099cd20-7237-4bdf-a180-b7126de5ef3d_800x.png?v=1722230645" },
  { _id: 3, name: "Shoes", price: 3500, category: "Fashion", rating: 4, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPBg9BlVPaxEYlDZtgxA6rKK1DxEm_R87C5Q&s" },
  { _id: 4, name: "Watch", price: 5000, category: "Accessories", rating: 5, image: "https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwa50f8711/images/Sonata/Catalog/77149SM02_1.jpg?sw=600&sh=600" },
];

export default function Home() {
  const [products, setProducts] = useState(STATIC_PRODUCTS);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data) && data.length) setProducts(data.slice(0, 4)); })
      .catch(() => {});
  }, []);

  const toggleWishlist = (id) =>
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? '#ffc107' : '#dee2e6' }}>★</span>
    ));

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-badge">🔥 New Arrivals 2024</div>
              <h1 className="hero-title text-white mb-4">
                Discover <span>Amazing</span><br />Products Online
              </h1>
              <p className="text-white-50 fs-5 mb-4">
                Shop the latest trends in electronics, fashion & more. Quality guaranteed with fast delivery.
              </p>
              <div className="d-flex gap-3 flex-wrap mb-5">
                <Link to="/Shop" className="btn btn-lg px-4 py-3 fw-bold rounded-pill text-white" style={{ background: '#6c63ff' }}>
                  Shop Now →
                </Link>
                <Link to="/Categories" className="btn btn-lg btn-outline-light px-4 py-3 rounded-pill">
                  Browse Categories
                </Link>
              </div>
              <div className="d-flex gap-3 flex-wrap">
                {[['10K+', 'Happy Customers'], ['500+', 'Products'], ['Free', 'Delivery'], ['24/7', 'Support']].map(([val, label]) => (
                  <div key={label} className="hero-stat">
                    <div className="fw-bold fs-5 text-white">{val}</div>
                    <div className="text-white-50" style={{ fontSize: '0.75rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6 text-center d-none d-lg-block">
              <div className="hero-img-wrapper">
                <img src="https://www.honor.com/content/dam/honor/uk/blog/2024/5-things-a-smartphone-can-do/imgs-01.jpg"
                  alt="hero" className="img-fluid rounded-4" style={{ maxHeight: 420, boxShadow: '0 30px 80px rgba(108,99,255,0.4)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-4 bg-white border-bottom">
        <div className="container">
          <div className="row g-3 text-center">
            {[['🚚', 'Free Shipping', 'On orders above ₹999'], ['🔄', 'Easy Returns', '30-day return policy'], ['🔒', 'Secure Payment', '100% safe checkout'], ['🎧', '24/7 Support', 'Always here to help']].map(([icon, title, sub]) => (
              <div key={title} className="col-6 col-md-3">
                <div className="d-flex align-items-center gap-3 justify-content-center justify-content-md-start">
                  <span style={{ fontSize: '2rem' }}>{icon}</span>
                  <div className="text-start">
                    <div className="fw-bold" style={{ fontSize: '0.9rem' }}>{title}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>{sub}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Featured Products</h2>
            <p className="text-muted mb-0">Handpicked just for you</p>
          </div>
          <Link to="/Shop" className="btn btn-outline-primary rounded-pill px-4">View All →</Link>
        </div>

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-sm-6 col-lg-3" key={product._id}>
              <div className="card product-card h-100">
                <div className="position-relative">
                  <img src={product.image} className="card-img-top" alt={product.name} style={{ height: 220, objectFit: 'cover' }} />
                  <span className="badge-category">{product.category}</span>
                  <button className="wishlist-btn" onClick={() => toggleWishlist(product._id)}>
                    {wishlist.includes(product._id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <div className="card-body d-flex flex-column p-3">
                  <h6 className="fw-bold mb-1">{product.name}</h6>
                  <div className="mb-2">{renderStars(product.rating)}</div>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="fw-bold fs-5" style={{ color: '#6c63ff' }}>₹{product.price?.toLocaleString()}</span>
                    <button className="btn btn-sm rounded-pill px-3 text-white fw-semibold" style={{ background: '#6c63ff' }}>
                      + Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offer Banner */}
      <section className="container pb-5">
        <div className="offer-banner text-white text-center p-5 rounded-4">
          <h2 className="fw-bold mb-2">🔥 Mega Sale — Up to 50% Off!</h2>
          <p className="mb-4 opacity-75">Limited time offer. Don't miss out on the best deals of the season.</p>
          <Link to="/Shop" className="btn btn-light btn-lg rounded-pill px-5 fw-bold" style={{ color: '#f5576c' }}>
            Grab Deals Now
          </Link>
        </div>
      </section>
    </div>
  );
}
