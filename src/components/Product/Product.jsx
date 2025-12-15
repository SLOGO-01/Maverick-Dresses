import React, { useState, useMemo } from 'react';
import './Product.css'; 
import { productData, categoryList } from "./Data"; 

const Product = () => {

  // 1. State for the currently selected category
  const [activeCategory, setActiveCategory] = useState("All Products");


  const handleEnquiry = (productName) => {
    const message = `I am interested in the product: "${productName}". Please send me a quote and detailed specifications.`;  
  
    // Save message so Contact form can read it
    localStorage.setItem("prefilledMessage", message);
  
    window.dispatchEvent(new Event("enquiry-message"));

    // 👉 Smooth scroll without changing page URL hash
    document.getElementById("contact-section").scrollIntoView({ behavior: "smooth" })
  };
  

  // 2. Logic to filter products
  // We use useMemo so this calculation only runs when dependencies change
  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") {
      return productData;
    }
    return productData.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="products">

      <h4 className="subtitle">Discover uniforms engineered for durability, comfort, and everyday excellence.</h4>

      {/* --- Filter Navigation Section --- */}
      <nav className="filter-nav-wrapper">
        <div className="filter-nav">
          {categoryList.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      {/* --- Product Cards Section --- */}
      <main className="product-grid">
        {filteredProducts.map((product, index) => (
          <div className="product-card" key={product.id} style={{ animationDelay: `${index * 0.05}s` }}>
            <img 
              src={product.image} 
              alt={product.name} 
              className="card-image" 
              loading="lazy" 
            />
            
  
    <div className="card-content">
      <span className="card-category">{product.category}</span>
      <h3 className="card-title">{product.name}</h3>
      <p className="card-desc">{product.description}</p>
      
      {/* --- REPLACED: Footer now contains the Enquiry button --- */}
      <div className="card-footer enquiry-footer">
        <button 
          className="enquiry-btn" 
          onClick={() => handleEnquiry(product.name)} // Call the new handler
        >
          <span role="img" aria-label="email">✉️</span> Make an Enquiry
        </button>
      </div>
     

  </div>
  
          </div>
        ))}
      </main>

      {/* Empty State Handling */}
      {filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
          <h3>No products found in this category.</h3>
        </div>
      )}
    </div>
  );
};

export default Product;