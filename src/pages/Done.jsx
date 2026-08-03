import React from 'react';
import { useTodos } from '../context/TodoContext';
import { RotateCcw, Trash2, CheckCircle } from 'lucide-react';

const formatDuration = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  if (minutes > 0) return `${minutes}m`;
  return `${seconds}s`;
};

const Done = () => {
  const { todos, toggleTodo, removeTodo } = useTodos();

  const doneTasks = todos.filter(t => t.done);

  return (
    <div className="page-container fadeIn">
      <header className="page-header">
        <div>
          <h1>Done</h1>
          <p className="subtitle">Completed tasks across all team members.</p>
        </div>
        <div className="stats-badge">
          <span className="stat-done">{doneTasks.length} Completed</span>
        </div>
      </header>

      <div className="task-list mt-2">
        {doneTasks.length === 0 ? (
          <div className="empty-state">
            <CheckCircle size={48} className="empty-icon" />
            <p>Nothing completed yet. Let's get to work!</p>
          </div>
        ) : (
          doneTasks.map(todo => (
            <div key={todo.id} className="task-card done-card">
              <div className="task-content">
                <div className="task-details ml-0">
                  <span className="task-text completed-text">{todo.text}</span>
                  <div className="task-meta">
                    <span className="meta-item">Assigned to: {todo.assignedTo}</span>
                    <span className="meta-divider">•</span>
                    <span className="meta-item">Open for approx {formatDuration(Date.now() - todo.createdAt)}</span>
                  </div>
                </div>
              </div>
              <div className="task-actions">
                <button 
                  className="btn-icon secondary-icon" 
                  onClick={() => toggleTodo(todo.id)}
                  title="Undo task"
                >
                  <RotateCcw size={18} />
                </button>
                <button 
                  className="btn-icon danger-icon" 
                  onClick={() => removeTodo(todo.id)}
                  title="Permanently Delete"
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

export default Done;
