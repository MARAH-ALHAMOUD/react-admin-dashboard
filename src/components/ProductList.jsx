import { useState, useEffect } from 'react';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with mock data
    const mockProducts = [
      { id: 1, name: "Serenity Moissanite Ring", price: 445, category: "rings", inStock: true },
      { id: 2, name: "Celestial Pearl Necklace", price: 389, category: "necklaces", inStock: true },
      { id: 3, name: "Aurora Drop Earrings", price: 295, category: "earrings", inStock: false },
      { id: 4, name: "Eternal Diamond Bracelet", price: 599, category: "bracelets", inStock: true },
      { id: 5, name: "Radiance Halo Ring", price: 525, category: "rings", inStock: true },
    ];
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <div className="loading-text">Loading products...</div>;

  return (
    <div className="products-list">
      <h2>Product Management</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <span><strong>{product.name}</strong> ({product.category})</span>
            <span>${product.price}</span>
            <span className={product.inStock ? 'in-stock' : 'out-stock'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;