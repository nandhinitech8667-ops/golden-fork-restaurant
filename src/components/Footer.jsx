import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>The Golden Fork</h3>
            <p>Elegant dining experience since 1998. Crafting memorable moments through exceptional cuisine.</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/reservations">Reservations</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul>
              <li><MapPin size={16} /> 123 Gourmet Street</li>
              <li><Phone size={16} /> (555) 123-4567</li>
              <li><Mail size={16} /> info@goldenfork.com</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Hours</h3>
            <ul>
              <li><Clock size={16} /> Mon-Thu: 11AM - 10PM</li>
              <li><Clock size={16} /> Fri-Sat: 11AM - 11PM</li>
              <li><Clock size={16} /> Sunday: 10AM - 9PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} The Golden Fork Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;