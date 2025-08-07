import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const containerStyle = {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
    margin: '20px auto',
    maxWidth: '400px'
  };

  const buttonStyle = {
    margin: '5px',
    padding: '10px 20px',
    fontSize: '16px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer'
  };

  const incrementStyle = { ...buttonStyle, backgroundColor: '#4CAF50', color: 'white' };
  const decrementStyle = { ...buttonStyle, backgroundColor: '#f44336', color: 'white' };
  const resetStyle = { ...buttonStyle, backgroundColor: '#008CBA', color: 'white' };

  return (
    <div style={containerStyle}>
      <h2>Counter: {count}</h2>
      <div>
        <button 
          style={incrementStyle}
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
        <button 
          style={decrementStyle}
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
        <button 
          style={resetStyle}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;