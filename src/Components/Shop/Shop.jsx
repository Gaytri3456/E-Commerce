import React, { useState, useEffect } from "react";

const STATIC_PRODUCTS = [
  { _id: 1, name: "Smartphone", price: 15000, category: "Electronics", rating: 5, image: "https://www.honor.com/content/dam/honor/uk/blog/2024/5-things-a-smartphone-can-do/imgs-01.jpg" },
  { _id: 2, name: "Laptop", price: 50000, category: "Electronics", rating: 4, image: "https://m.media-amazon.com/images/I/61zWFTCfWeL._AC_UF1000,1000_QL80_.jpg" },
  { _id: 3, name: "Shoes", price: 3000, category: "Fashion", rating: 4, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPBg9BlVPaxEYlDZtgxA6rKK1DxEm_R87C5Q&s" },
  { _id: 4, name: "T-Shirt", price: 800, category: "Fashion", rating: 3, image: "https://gogirgit.com/cdn/shop/products/awsome-attitude-new-generation-cool-black-round-neck-half-sleeve-gogirgit-com-men-s-raphic-t-shirt_1800x.jpg?v=1664879151" },
  { _id: 5, name: "Watch", price: 4000, category: "Accessories", rating: 5, image: "https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwa50f8711/images/Sonata/Catalog/77149SM02_1.jpg?sw=600&sh=600" },
  { _id: 6, name: "Headphones", price: 2000, category: "Electronics", rating: 4, image: "https://www.leafstudios.in/cdn/shop/files/1_1099cd20-7237-4bdf-a180-b7126de5ef3d_800x.png?v=1722230645" },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Accessories"];

export default function Shop() {
  const [products, setProducts] = useState(STATIC_PRODUCTS);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data) && data.length) setProducts(data); })
      .catch(() => {});
  }, []);

  const toggleWishlist = (id) =>
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

  const addToCart = (id) =>
    setCart(prev => prev.includes(id) ? prev : [...prev, id]);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? '#ffc107' : '#dee2e6', fontSize: '0.85rem' }}>★</span>
    ));

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (activeCategory === "All" || p.category === activeCategory)
  );

  if (sortBy === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      {/* Page Header */}
      <div className="py-5 text-white text-center" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
        <h1 className="fw-bold mb-2">Our Shop</h1>
        <p className="text-white-50 mb-0">Discover {products.length}+ amazing products</p>
      </div>

      <div className="container py-5">
        {/* Filters Row */}
        <div className="row g-3 mb-4 align-items-center">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">🔍</span>
              <input type="text" className="form-control border-start-0 ps-0" placeholder="Search products..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ borderRadius: '0 50px 50px 0' }} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex gap-2 flex-wrap">
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`btn btn-sm rounded-pill px-3 ${activeCategory === cat ? 'text-white' : 'btn-outline-secondary'}`}
                  style={activeCategory === cat ? { background: '#6c63ff', border: 'none' } : {}}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="col-md-3">
            <select className="form-select rounded-pill" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <p className="text-muted mb-4">{filtered.length} products found</p>

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <div className="row g-4">
            {filtered.map(product => (
              <div className="col-sm-6 col-lg-4 col-xl-3" key={product._id}>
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
                      <button
                        onClick={() => addToCart(product._id)}
                        className={`btn btn-sm rounded-pill px-3 fw-semibold ${cart.includes(product._id) ? 'btn-success' : 'text-white'}`}
                        style={!cart.includes(product._id) ? { background: '#6c63ff' } : {}}>
                        {cart.includes(product._id) ? '✓ Added' : '+ Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem' }}>🔍</div>
            <h4 className="mt-3 text-muted">No products found</h4>
            <p className="text-muted">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
