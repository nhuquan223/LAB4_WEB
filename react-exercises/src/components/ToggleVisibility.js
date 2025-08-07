import React, { useState } from 'react';

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false);

  const containerStyle = {
    textAlign: 'center',
    padding: '20px',
    margin: '20px auto',
    maxWidth: '500px'
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#FF9800',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  const contentStyle = {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#e7f3ff',
    borderRadius: '5px',
    border: '1px solid #b3d9ff'
  };

  return (
    <div style={containerStyle}>
      <button 
        style={buttonStyle}
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? 'Hide Content' : 'Show Content'}
      </button>
      
      {isVisible && (
        <div style={contentStyle}>
          <p>
            This is the toggleable content! You can hide and show this paragraph 
            by clicking the button above. This demonstrates conditional rendering in React.
          </p>
        </div>
      )}
    </div>
  );
}

export default ToggleVisibility;