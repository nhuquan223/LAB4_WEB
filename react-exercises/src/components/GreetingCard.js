import React from 'react';

function GreetingCard({ name }) {
  const cardStyle = {
    backgroundColor: '#f9f9f9',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    margin: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '300px'
  };

  return (
    <div style={cardStyle}>
      <h2>Hello, {name}!</h2>
      <p>Welcome to React.</p>
    </div>
  );
}

export default GreetingCard;