import React from 'react';
import { NavLink } from 'react-router-dom';
import { CheckSquare, Users, CheckCircle } from 'lucide-react';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <CheckSquare className="logo-icon" size={24} />
          <span>TaskSync</span>
        </div>
        <div className="nav-links">
          <NavLink to="/my-tasks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <CheckSquare size={18} />
            My Tasks
          </NavLink>
          <NavLink to="/team-tasks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <Users size={18} />
            Team Tasks
          </NavLink>
          <NavLink to="/done" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <CheckCircle size={18} />
            Done
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
