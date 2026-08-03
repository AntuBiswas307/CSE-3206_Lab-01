import React, { createContext, useContext, useState } from 'react';

const TodoContext = createContext();

export const useTodos = () => {
  return useContext(TodoContext);
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  
  const currentUser = "me";

  const addTodo = (text, assignedTo = currentUser) => {
    if (!text.trim()) return;
    const newTodo = {
      id: Date.now().toString(),
      text,
      owner: currentUser,
      assignedTo,
      done: false,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const removeTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const reassignTodo = (id, newAssignee) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, assignedTo: newAssignee } : todo
    ));
  };

  const value = {
    todos,
    currentUser,
    addTodo,
    toggleTodo,
    removeTodo,
    editTodo,
    reassignTodo
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};
