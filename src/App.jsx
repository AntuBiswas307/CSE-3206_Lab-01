import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import NavBar from './components/NavBar';
import MyTasks from './pages/MyTasks';
import TeamTasks from './pages/TeamTasks';
import Done from './pages/Done';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <TodoProvider>
        <div className="app-container">
          <NavBar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/my-tasks" replace />} />
              <Route path="/my-tasks" element={<MyTasks />} />
              <Route path="/team-tasks" element={<TeamTasks />} />
              <Route path="/done" element={<Done />} />
            </Routes>
          </main>
        </div>
      </TodoProvider>
    </BrowserRouter>
  );
}

export default App;
