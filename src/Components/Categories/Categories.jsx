import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "Electronics", icon: "💻", count: "120+ items", color: "#6c63ff", image: "https://images-cdn.ubuy.co.in/1CFEY2UE-mystery-electronic-box-unexpected-gift.jpg" },
  { id: 2, name: "Fashion", icon: "👗", count: "200+ items", color: "#f5576c", image: "https://babiesfrock.in/cdn/shop/files/Front_1.jpg?v=1672838697&width=3840" },
  { id: 3, name: "Accessories", icon: "⌚", count: "80+ items", color: "#f093fb", image: "https://www.bewakoof.com/blog/wp-content/uploads/2023/04/image-125.png" },
  { id: 4, name: "Home & Kitchen", icon: "🏠", count: "150+ items", color: "#4facfe", image: "https://vaya.in/wp-content/uploads/2021/05/10-Must-Have-Appliances-for-Easy-Kitchen-Chores.jpg" },
  { id: 5, name: "Beauty", icon: "💄", count: "90+ items", color: "#fa709a", image: "https://media.licdn.com/dms/image/v2/D5612AQG8yQ0ALKz8xQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1713534314228?e=2147483647&v=beta&t=LMNcFCwswhBp2wOTwgOd36zqeutAjjuUhdJmTwFsjHQ" },
  { id: 6, name: "Sports", icon: "⚽", count: "60+ items", color: "#43e97b", image: "https://rockytopsportsworld.com/wp-content/uploads/2019/07/sports-balls.jpg" },
];

export default function Categories() {
  return (
    <div>
      {/* Page Header */}
      <div className="py-5 text-white text-center" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
        <h1 className="fw-bold mb-2">Shop by Categories</h1>
        <p className="text-white-50 mb-0">Find exactly what you're looking for</p>
      </div>

      <div className="container py-5">

        {/* Category Cards */}
        <div className="row g-4">
          {categories.map(cat => (
            <div className="col-sm-6 col-lg-4" key={cat.id}>
              <div className="category-card card position-relative overflow-hidden">
                <img src={cat.image} className="card-img-top" alt={cat.name} style={{ height: 220, objectFit: 'cover' }} />
                <div className="category-overlay">
                  <div className="d-flex justify-content-between align-items-end">
                    <div>
                      <span style={{ fontSize: '1.8rem' }}>{cat.icon}</span>
                      <h5 className="fw-bold mb-0 mt-1">{cat.name}</h5>
                      <small className="opacity-75">{cat.count}</small>
                    </div>
                    <Link to="/Shop" className="btn btn-sm rounded-pill px-3 text-white fw-semibold"
                      style={{ background: cat.color, border: 'none' }}>
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Banner */}
        <div className="mt-5 p-5 rounded-4 text-white text-center" style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
          <h3 className="fw-bold mb-2">🎉 Explore All Categories & Save Big!</h3>
          <p className="mb-4 opacity-75">New products added every week. Be the first to discover them.</p>
          <Link to="/Shop" className="btn btn-light btn-lg rounded-pill px-5 fw-bold" style={{ color: '#4facfe' }}>
            Shop All Products
          </Link>
        </div>

      </div>
    </div>
  );
}
