import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          FitPlanHub
        </Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/">Home</Link>
              {user.role === 'user' && <Link to="/feed">My Feed</Link>}
              {user.role === 'trainer' && (
                <Link to="/trainer/dashboard">Dashboard</Link>
              )}
              <span className="user-name">Hello, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

