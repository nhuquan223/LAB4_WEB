import React from 'react';
import { useTheme } from './ThemeContext';

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <button
        onClick={toggleTheme}
        style={{
          background: theme === 'light' ? '#fff' : '#333',
          color: theme === 'light' ? '#333' : '#fff',
          padding: '10px 20px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Toggle Theme ({theme})
      </button>
    </div>
  );
}

export default ThemeSwitcher;
