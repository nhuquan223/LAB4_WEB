import React, { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    'Learn React fundamentals',
    'Build a todo app',
    'Master useState Hook'
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, inputValue]);
      setInputValue('');
    }
  };

  const containerStyle = {
    maxWidth: '500px',
    margin: '20px auto',
    padding: '20px'
  };

  const inputStyle = {
    width: '70%',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ddd'
  };

  const buttonStyle = {
    width: '25%',
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginLeft: '5px'
  };

  const listStyle = {
    listStyleType: 'none',
    padding: '0'
  };

  const listItemStyle = {
    padding: '10px',
    margin: '5px 0',
    backgroundColor: '#f9f9f9',
    borderRadius: '5px',
    border: '1px solid #ddd'
  };

  return (
    <div style={containerStyle}>
      <h2>Todo List</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new todo..."
          style={inputStyle}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo} style={buttonStyle}>
          Add Todo
        </button>
      </div>
      <ul style={listStyle}>
        {todos.map((todo, index) => (
          <li key={index} style={listItemStyle}>
            {todo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;