import React, { useState } from 'react';
import AddTodo from './AddTodo';
import Todos from './Todos';

const Home = () => {
  const [todos, setTodos] = useState([]);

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
