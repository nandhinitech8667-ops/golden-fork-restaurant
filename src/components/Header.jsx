// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Utensils } from 'lucide-react';
import './Header.css';

const Header = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/menu', label: 'Menu' },
    { path: '/reservation', label: 'Reservations' }, // Make sure this matches your route
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
          <Utensils className="logo-icon" size={28} />
          <span>The Golden Fork</span>
        </Link>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav ${isOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Authentication Section */}
          <div className="auth-section">
            {user ? (
              <div className="user-section">
                <span className="welcome">Welcome, {user.name}</span>
                <button onClick={() => { onLogout(); setIsOpen(false); }} className="logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="login-btn nav-link"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;