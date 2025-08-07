import React, { useState } from 'react';
import { useCart } from './CartContext';

function Checkout() {
  const { cart, clearCart } = useCart();
  const [success, setSuccess] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return <div style={{ maxWidth: 500, margin: '30px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 20, textAlign: 'center', color: 'green' }}><h2>Order placed successfully!</h2></div>;
  }

  return (
    <div style={{ maxWidth: 500, margin: '30px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 20 }}>
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.map(item => (
              <li key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
                <img src={item.image} alt={item.name} style={{ width: 40, height: 40, marginRight: 10, borderRadius: 4 }} />
                <span style={{ flex: 1 }}>{item.name} x {item.qty}</span>
                <span style={{ width: 60, textAlign: 'right' }}>${item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 16, fontWeight: 'bold' }}>Total: ${total}</div>
          <button onClick={handleCheckout} style={{ marginTop: 16, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', cursor: 'pointer' }}>Place Order</button>
        </>
      )}
    </div>
  );
}

export default Checkout;
