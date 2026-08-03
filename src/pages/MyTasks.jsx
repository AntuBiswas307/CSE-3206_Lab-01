import React, { useState } from 'react';
import { useTodos } from '../context/TodoContext';
import { Plus, CheckCircle2, Trash2 } from 'lucide-react';

const MyTasks = () => {
  const { todos, currentUser, addTodo, toggleTodo, removeTodo } = useTodos();
  const [newTask, setNewTask] = useState("");

  const myOpenTasks = todos.filter(t => t.assignedTo === currentUser && !t.done);
  const myDoneTasksCount = todos.filter(t => t.assignedTo === currentUser && t.done).length;

  const handleAdd = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      addTodo(newTask, currentUser);
      setNewTask("");
    }
  };

  return (
    <div className="page-container fadeIn">
      <header className="page-header">
        <div>
          <h1>My Tasks</h1>
          <p className="subtitle">Focus on what you need to do today.</p>
        </div>
        <div className="stats-badge">
          <span className="stat-open">{myOpenTasks.length} Active</span>
          <span className="stat-divider">|</span>
          <span className="stat-done">{myDoneTasksCount} Done</span>
        </div>
      </header>

      <form onSubmit={handleAdd} className="add-task-form">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="task-input"
        />
        <button type="submit" className="btn-primary" disabled={!newTask.trim()}>
          <Plus size={18} /> Add Task
        </button>
      </form>

      <div className="task-list">
        {myOpenTasks.length === 0 ? (
          <div className="empty-state">
            <CheckCircle2 size={48} className="empty-icon" />
            <p>You have no active tasks. Enjoy your day!</p>
          </div>
        ) : (
          myOpenTasks.map(todo => (
            <div key={todo.id} className="task-card">
              <div className="task-content">
                <button
                  className="btn-checkbox"
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="Mark done"
                >
                  <div className="checkbox-circle"></div>
                </button>
                <span className="task-text">{todo.text}</span>
              </div>
              <div className="task-actions">
                <button
                  className="btn-icon danger-icon"
                  onClick={() => removeTodo(todo.id)}
                  title="Delete task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

<p>This paragraph was added by sounogorge-ops</p>

export default MyTasks;