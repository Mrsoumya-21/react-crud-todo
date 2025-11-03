import React, { useState, useEffect } from 'react';
import AddTodo from './AddTodo';
import Todos from './Todos';

const Home = () => {
  // ✅ Load saved todos from localStorage on initial render
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // ✅ Automatically save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title, desc) => {
    const newTodo = {
      id: Date.now(),
      title,
      desc,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id, newTitle, newDesc) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle, desc: newDesc } : todo
      )
    );
  };

  return (
    <div>
      <AddTodo onAdd={addTodo} />
      <Todos todos={todos} onDelete={deleteTodo} onUpdate={updateTodo} />
    </div>
  );
};

export default Home;
