import React from 'react';

function HelloWorld() {
  const headingStyle = {
    textAlign: 'center',
    color: 'blue',
    fontSize: '2rem',
    marginTop: '50px'
  };

  return (
    <h1 style={headingStyle}>
      Hello, React World!
    </h1>
  );
}

export default HelloWorld;