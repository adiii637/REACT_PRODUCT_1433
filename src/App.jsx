import { useState } from 'react'
import './App.css'

function App() {
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
    { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
    { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
    { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
    { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
  ]

  const categories = ["All", "Electronics", "Clothing", "Home"]

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Filter products based on search term and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container">
      <h1>Product Search & Filter</h1>
      
      {/* Search Bar */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search products by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Category Filter */}
      <div className="filter-section">
        <h3>Filter by Category:</h3>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Display */}
      <div className="products-section">
        <h2>Products ({filteredProducts.length})</h2>
        {filteredProducts.length > 0 ? (
          <div className="products-list">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-name">{product.name}</div>
                <div className="product-category">{product.category}</div>
                <div className="product-price">₹{product.price.toLocaleString('en-IN')}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-products">No products found. Try adjusting your search or filter.</div>
        )}
      </div>
    </div>
  )
}

export default App
