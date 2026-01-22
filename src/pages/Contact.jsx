// src/pages/Contact.jsx
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="hero-subtitle">We'd love to hear from you</p>
        </div>
      </section>

      <div className="container">
        <div className="contact-content">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-section">
              <h2>Get in Touch</h2>
              <p>Have questions, feedback, or just want to say hello? We're here to help!</p>
              
              <div className="contact-details">
                <div className="detail-item">
                  <div className="detail-icon">📍</div>
                  <div className="detail-content">
                    <h3>Visit Us</h3>
                    <p>123 Food Street, Colaba</p>
                    <p>Mumbai, India 400001</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <div className="detail-icon">📞</div>
                  <div className="detail-content">
                    <h3>Call Us</h3>
                    <p>+91 98765 43210</p>
                    <p>+91 98765 43211</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <div className="detail-icon">✉️</div>
                  <div className="detail-content">
                    <h3>Email Us</h3>
                    <p>info@saffronpalace.com</p>
                    <p>reservations@saffronpalace.com</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <div className="detail-icon">⏰</div>
                  <div className="detail-content">
                    <h3>Opening Hours</h3>
                    <p><strong>Monday - Sunday:</strong> 11:00 AM - 11:00 PM</p>
                    <p><strong>Kitchen Last Order:</strong> 10:30 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="#" className="social-icon">📘</a>
                  <a href="#" className="social-icon">📷</a>
                  <a href="#" className="social-icon">🐦</a>
                  <a href="#" className="social-icon">📺</a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="reservation">Reservation Inquiry</option>
                    <option value="feedback">Feedback & Suggestions</option>
                    <option value="catering">Catering Services</option>
                    <option value="events">Private Events</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Enter your message here..."
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <h3>📍 Saffron Palace Location</h3>
                <p>123 Food Street, Colaba, Mumbai, India 400001</p>
                <div className="map-directions">
                  <p><strong>Nearest Metro:</strong> Colaba Station (5 mins walk)</p>
                  <p><strong>Parking:</strong> Available at nearby parking lot</p>
                </div>
                <a 
                  href="https://maps.google.com/?q=123+Food+Street,+Mumbai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="directions-btn"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do you offer home delivery?</h3>
              <p>Yes, we offer home delivery within a 10km radius. Minimum order is ₹500 for free delivery.</p>
            </div>
            <div className="faq-item">
              <h3>Do you have vegetarian options?</h3>
              <p>Absolutely! We have an extensive vegetarian menu with over 30 different dishes.</p>
            </div>
            <div className="faq-item">
              <h3>Can I book for large groups?</h3>
              <p>Yes, we can accommodate groups of up to 50 people. Please call us in advance for reservations.</p>
            </div>
            <div className="faq-item">
              <h3>Do you have parking facilities?</h3>
              <p>Yes, we have valet parking available for our dine-in customers.</p>
            </div>
            <div className="faq-item">
              <h3>Are you open on holidays?</h3>
              <p>We are open 365 days a year, including all holidays.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer catering services?</h3>
              <p>Yes, we provide catering for weddings, corporate events, and private parties.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;