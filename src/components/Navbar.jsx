import React, { useState } from 'react';
import './Navbar.css';
import { FaPizzaSlice, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="/" className="nav-logo">
          <FaPizzaSlice className="logo-icon" />
          <div className="logo-text">
            <span className="logo-main">Pizza Palace</span>
            <span className="logo-sub">Authentic Italian Taste</span>
          </div>
        </a>

        <div 
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.name} className="nav-item">
              <a 
                href={item.path} 
                className="nav-link"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            </li>
          ))}
          <li className="nav-item">
            <a href="/order" className="order-btn">
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;