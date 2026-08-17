import React, { useState } from 'react';
import { useTodos } from '../context/TodoContext';
import { Plus, Users2, Trash2 } from 'lucide-react';

const TEAM_MEMBERS = ["Anonnoy", "Arik"];

const TeamTasks = () => {
  const { todos, currentUser, addTodo, toggleTodo, removeTodo } = useTodos();
  const [newTask, setNewTask] = useState("");
  const [assignee, setAssignee] = useState(TEAM_MEMBERS[0]);

  const teamOpenTasks = todos.filter(t => t.assignedTo !== currentUser && !t.done);
  const teamDoneTasksCount = todos.filter(t => t.assignedTo !== currentUser && t.done).length;

  const handleAdd = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      addTodo(newTask, assignee);
      setNewTask("");
    }
  };

  return (
    <div className="page-container fadeIn">
      <header className="page-header">
        <div>
          <h1>Team Tasks</h1>
          <p className="subtitle">Collaborate and assign work across the team.</p>
        </div>
        <div className="stats-badge">
          <span className="stat-open">{teamOpenTasks.length} Active</span>
          <span className="stat-divider">|</span>
          <span className="stat-done">{teamDoneTasksCount} Done</span>
        </div>
      </header>

      <form onSubmit={handleAdd} className="add-task-form multi-input-form">
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="task-input flex-1"
        />
        <select 
          className="assignee-select"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        >
          {TEAM_MEMBERS.map(member => (
            <option key={member} value={member}>{member}</option>
          ))}
        </select>
        <button type="submit" className="btn-primary" disabled={!newTask.trim()}>
          <Plus size={18} /> Add
        </button>
      </form>

      <div className="task-list">
        {teamOpenTasks.length === 0 ? (
          <div className="empty-state">
            <Users2 size={48} className="empty-icon" />
            <p>The team is all caught up!</p>
          </div>
        ) : (
          teamOpenTasks.map(todo => (
            <div key={todo.id} className="task-card">
              <div className="task-content">
                <button 
                  className="btn-checkbox" 
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="Mark done"
                >
                  <div className="checkbox-circle"></div>
                </button>
                <div className="task-details">
                  <span className="task-text">{todo.text}</span>
                  <span className="task-owner">Created by {todo.owner}</span>
                </div>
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

export default TeamTasks;

//added later