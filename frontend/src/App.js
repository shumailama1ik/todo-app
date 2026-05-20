import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// ✅ API base URL fixed
const API_URL = 'http://localhost:5000/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
      console.log('Fetched todos:', res.data); // Debug ke liye
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const addTodo = async () => {
    if (input.trim()) {
      try {
        const res = await axios.post(API_URL, { text: input });
        setTodos([...todos, res.data]);
        setInput('');
        console.log('Added todo:', res.data);
      } catch (err) {
        console.error('Add error:', err);
      }
    }
  };

  const toggleTodo = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTodos(todos.map(todo => todo._id === id ? res.data : todo));
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <div className="app">
      <h1>✅ Todo App</h1>
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a new task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className={todo.completed ? 'completed' : ''}>
            <span onClick={() => toggleTodo(todo._id)}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;