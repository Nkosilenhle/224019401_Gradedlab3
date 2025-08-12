import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = () => {
    setLoading(true);
    setError(null);
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load products");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1 className="title">🛍 Product Catalog</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button
          onClick={() => setSearchQuery("")}
          className="btn clear-btn"
          aria-label="Clear search"
        >
          Clear
        </button>
      </div>

      {loading && <p className="status-msg">Loading products...</p>}
      {error && (
        <div className="status-msg error">
          <p>{error}</p>
          <button onClick={fetchProducts} className="btn retry-btn">Retry</button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="status-msg">No products found.</p>
      )}

      <div className="product-grid">
        {!loading &&
          !error &&
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="price">ZAR{product.price}</p>
              <p className="desc">
                {product.description.length > 100
                  ? product.description.slice(0, 100) + "..."
                  : product.description}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;
