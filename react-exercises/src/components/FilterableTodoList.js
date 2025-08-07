import React, { useState } from 'react';

function FilterableTodoList() {
  const [todos, setTodos] = useState([
    'Learn React fundamentals',
    'Build a todo app',
    'Master useState Hook',
    'Implement filtering',
    'Practice React concepts'
  ]);
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, inputValue]);
      setInputValue('');
    }
  };

  const filteredTodos = todos.filter(todo =>
    todo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerStyle = {
    maxWidth: '600px',
    margin: '20px auto',
    padding: '20px'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    marginBottom: '10px'
  };

  const addInputStyle = {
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

  const noResultsStyle = {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    padding: '20px'
  };

  return (
    <div style={containerStyle}>
      <h2>Filterable Todo List</h2>
      
      {/* Search Input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search todos..."
        style={inputStyle}
      />
      
      {/* Add Todo Input */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new todo..."
          style={addInputStyle}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo} style={buttonStyle}>
          Add Todo
        </button>
      </div>
      
      {/* Todo List */}
      <ul style={listStyle}>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo, index) => (
            <li key={index} style={listItemStyle}>
              {todo}
            </li>
          ))
        ) : (
          <div style={noResultsStyle}>
            No todos match your search criteria.
          </div>
        )}
      </ul>
      
      <p style={{ color: '#666', fontSize: '14px' }}>
        Showing {filteredTodos.length} of {todos.length} todos
      </p>
    </div>
  );
}

export default FilterableTodoList;