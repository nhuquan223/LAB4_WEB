import React, { useState } from 'react';

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1200, image: 'https://via.placeholder.com/120?text=Laptop' },
  { id: 2, name: 'Smartphone', price: 800, image: 'https://via.placeholder.com/120?text=Phone' },
  { id: 3, name: 'Headphones', price: 150, image: 'https://via.placeholder.com/120?text=Headphones' },
  { id: 4, name: 'Camera', price: 500, image: 'https://via.placeholder.com/120?text=Camera' },
  { id: 5, name: 'Watch', price: 200, image: 'https://via.placeholder.com/120?text=Watch' },
];

function ProductList({ onAddToCart }) {
  const [filter, setFilter] = useState('');
  const filtered = mockProducts.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div style={{ maxWidth: 900, margin: '30px auto' }}>
      <h2 style={{ textAlign: 'center' }}>Product Listing</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        style={{ width: '100%', padding: 10, marginBottom: 20, borderRadius: 5, border: '1px solid #ccc' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center' }}>
        {filtered.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, width: 180, background: '#fff', textAlign: 'center', boxShadow: '0 2px 8px #eee' }}>
            <img src={product.image} alt={product.name} style={{ width: 120, height: 120, objectFit: 'cover', marginBottom: 10 }} />
            <h4>{product.name}</h4>
            <p style={{ color: '#1976d2', fontWeight: 'bold' }}>${product.price}</p>
            <button onClick={() => onAddToCart(product)} style={{ padding: '8px 16px', borderRadius: 4, background: '#1976d2', color: '#fff', border: 'none', cursor: 'pointer' }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
