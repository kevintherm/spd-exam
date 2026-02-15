import React, { useState } from 'react';
import useAuthStore from '../store/useAuthStore';
import './Navbar.css';

const Navbar = ({ variant = 'landing', currentPage = 'home' }) => {
  const { user, logout, isAuthenticated } = useAuthStore();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.hash = '#landing';
  };
  if (variant === 'auth') {
    return null;
  }

  if (variant === 'dashboard') {
    return (
      <nav className="navbar-dashboard">
        <div className="navbar-container">
          <div className="navbar-brand">
            <div className="logo-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="url(#gradient)" />
                <path d="M20 10L25 18H15L20 10Z" fill="white" />
                <circle cx="20" cy="25" r="3" fill="white" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#db2777" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          
          <div className="navbar-menu">
            <a href="#home" className={currentPage === 'home' ? 'active' : ''}>Home</a>
            <a href="#courses" className={currentPage === 'courses' ? 'active' : ''}>Courses</a>
            <a href="#assignments" className={currentPage === 'assignments' ? 'active' : ''}>Assignments</a>
          </div>

          <div className="navbar-actions">
            <button className="icon-btn" aria-label="Notifications">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <button className="icon-btn" aria-label="Profile" onClick={() => setShowProfileMenu(!showProfileMenu)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                right: '1rem',
                top: '4rem',
                background: 'white',
                borderRadius: '0.5rem',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                padding: '1rem',
                minWidth: '200px',
                zIndex: 1000
              }}>
                {user && (
                  <div style={{ marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #e5e5e5' }}>
                    <p style={{ fontWeight: 600, color: '#171717' }}>{user.name}</p>
                    <p style={{ fontSize: '0.875rem', color: '#525252' }}>{user.email}</p>
                  </div>
                )}
                <button 
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    background: '#fee2e2',
                    color: '#991b1b',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: '0.875rem'
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar-landing">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="logo-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" fill="url(#gradient)" />
              <path d="M20 10L25 18H15L20 10Z" fill="white" />
              <circle cx="20" cy="25" r="3" fill="white" />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">PREPTIME</span>
        </div>

        <div className="navbar-menu">
          <div className="dropdown">
            <button className="dropdown-btn">
              Instructors
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </div>
          <div className="dropdown">
            <button className="dropdown-btn">
              All Categories
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </div>
          <a href="#plans">View Plans</a>
        </div>

        <div className="navbar-actions">
          <button className="icon-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="btn btn-outline" onClick={() => window.location.hash = '#login'}>Login</button>
          <button className="btn btn-primary" onClick={() => window.location.hash = '#register'}>Register</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
