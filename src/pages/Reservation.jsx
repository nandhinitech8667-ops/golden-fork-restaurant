// Reservation.jsx - Fixed Version
import React, { useState, useEffect } from 'react';
import './Reservation.css';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '18:00',
    guests: '2',
    occasion: '',
    specialRequests: '',
    tablePreference: 'standard'
  });

  const [availableTimes, setAvailableTimes] = useState([]);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservationId, setReservationId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTables, setSelectedTables] = useState([]);
  const [tablesData, setTablesData] = useState([]);
  const [showTableBooking, setShowTableBooking] = useState(false);

  // Add hover sound effect
  const playHoverSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  // Add click animation
  const handleButtonClick = (e) => {
    if (!e.currentTarget) return;
    
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.7);
      transform: scale(0);
      animation: ripple 0.6s linear;
      width: ${size}px;
      height: ${size}px;
      top: ${y}px;
      left: ${x}px;
      pointer-events: none;
      z-index: 1;
    `;
    
    button.appendChild(ripple);
    setTimeout(() => {
      if (ripple.parentNode === button) {
        button.removeChild(ripple);
      }
    }, 600);
  };

  // Add styles to document head
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Initialize tables data
  const initializeTables = () => {
    const tables = [
      // Window Area
      { id: 'W1', number: 'W-01', capacity: 2, type: 'window', status: 'available', price: 20, section: 'window' },
      { id: 'W2', number: 'W-02', capacity: 4, type: 'window', status: 'available', price: 30, section: 'window' },
      { id: 'W3', number: 'W-03', capacity: 2, type: 'window', status: 'booked', price: 20, section: 'window' },
      { id: 'W4', number: 'W-04', capacity: 4, type: 'window', status: 'available', price: 30, section: 'window' },
      
      // Center Area
      { id: 'C1', number: 'C-01', capacity: 2, type: 'standard', status: 'available', price: 15, section: 'main' },
      { id: 'C2', number: 'C-02', capacity: 4, type: 'standard', status: 'available', price: 25, section: 'main' },
      { id: 'C3', number: 'C-03', capacity: 6, type: 'round', status: 'available', price: 35, section: 'main' },
      { id: 'C4', number: 'C-04', capacity: 2, type: 'standard', status: 'reserved', price: 15, section: 'main' },
      
      // VIP Area
      { id: 'V1', number: 'V-01', capacity: 4, type: 'booth', status: 'available', price: 40, section: 'vip' },
      { id: 'V2', number: 'V-02', capacity: 6, type: 'booth', status: 'available', price: 50, section: 'vip' },
      { id: 'V3', number: 'V-03', capacity: 8, type: 'round', status: 'booked', price: 60, section: 'vip' },
      
      // Bar Area
      { id: 'B1', number: 'B-01', capacity: 1, type: 'bar', status: 'available', price: 10, section: 'bar' },
      { id: 'B2', number: 'B-02', capacity: 1, type: 'bar', status: 'available', price: 10, section: 'bar' },
      { id: 'B3', number: 'B-03', capacity: 1, type: 'bar', status: 'booked', price: 10, section: 'bar' },
      { id: 'B4', number: 'B-04', capacity: 1, type: 'bar', status: 'available', price: 10, section: 'bar' },
    ];
    
    // Simulate some tables being booked
    const updatedTables = tables.map(table => ({
      ...table,
      status: Math.random() > 0.7 ? 'booked' : table.status === 'booked' ? 'booked' : 'available'
    }));
    
    setTablesData(updatedTables);
  };

  // Generate available times based on selected date
  useEffect(() => {
    if (selectedDate) {
      const times = [];
      const isWeekend = ['Friday', 'Saturday'].includes(
        new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' })
      );
      
      // Different time slots for weekdays vs weekends
      if (isWeekend) {
        for (let hour = 17; hour <= 22; hour++) {
          times.push(`${hour}:00`);
          times.push(`${hour}:30`);
        }
      } else {
        for (let hour = 17; hour <= 21; hour++) {
          times.push(`${hour}:00`);
          times.push(`${hour}:30`);
        }
      }
      setAvailableTimes(times);
    }
  }, [selectedDate]);

  // Initialize tables on component mount
  useEffect(() => {
    initializeTables();
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setTablesData(prev => prev.map(table => ({
        ...table,
        status: table.status === 'reserved' && Math.random() > 0.8 ? 'available' : table.status
      })));
    }, 10000); // Update every 10 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Update available times when date changes
    if (name === 'date') {
      setSelectedDate(value);
    }
  };

  // Handle table selection
  const handleTableSelect = (table) => {
    if (table.status !== 'available') return;
    
    setSelectedTables(prev => {
      const isSelected = prev.find(t => t.id === table.id);
      
      if (isSelected) {
        // Remove table if already selected
        return prev.filter(t => t.id !== table.id);
      } else {
        // Check if we have enough capacity for guests
        const totalCapacity = prev.reduce((sum, t) => sum + t.capacity, 0);
        const guests = parseInt(formData.guests) || 0;
        
        if (totalCapacity + table.capacity >= guests || guests === 0) {
          return [...prev, table];
        } else {
          alert(`Please select tables with total capacity of ${guests} or more guests`);
          return prev;
        }
      }
    });
  };

  // Get table shape class
  const getTableShapeClass = (type) => {
    const shapes = {
      'standard': 'table-square',
      'window': 'table-square',
      'round': 'table-round',
      'booth': 'table-booth',
      'bar': 'table-bar'
    };
    return shapes[type] || 'table-square';
  };

  // Render table section
  const renderTableSection = (title, sectionType) => {
    const tables = tablesData.filter(table => table.section === sectionType);
    
    return (
      <div className="table-section">
        <h4 className="section-title">{title}</h4>
        <div className={sectionType === 'vip' ? 'table-group-vertical' : 'table-group'}>
          {tables.map(table => {
            const isSelected = selectedTables.find(t => t.id === table.id);
            const seatClass = `table-seat ${getTableShapeClass(table.type)} ${table.status} ${
              table.type === 'window' ? 'window' : ''
            } ${isSelected ? 'selected' : ''}`;
            
            return (
              <div key={table.id} className="table">
                <div 
                  className={seatClass}
                  onClick={() => handleTableSelect(table)}
                  title={`Table ${table.number} - ${table.capacity} seats - $${table.price}`}
                >
                  {table.number}
                </div>
                <div className="table-info">
                  <span className="table-number">{table.number}</span>
                  <span className="table-capacity">{table.capacity} seats</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Calculate total price
  const calculateTotalPrice = () => {
    return selectedTables.reduce((sum, table) => sum + table.price, 0);
  };

  // Generate unique reservation ID
  const generateReservationId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'RES-';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Validate table selection
  const validateTableSelection = () => {
    if (!formData.guests || formData.guests === '') return true;
    
    const totalCapacity = selectedTables.reduce((sum, table) => sum + table.capacity, 0);
    const guests = parseInt(formData.guests);
    
    return totalCapacity >= guests;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate table selection if table booking was shown
    if (showTableBooking && selectedTables.length === 0) {
      alert('Please select at least one table');
      return;
    }
    
    if (showTableBooking && !validateTableSelection()) {
      alert(`Selected tables don't have enough capacity for ${formData.guests} guests`);
      return;
    }
    
    // Generate unique reservation ID
    const id = generateReservationId();
    setReservationId(id);
    
    // Prepare reservation data
    const reservationData = {
      ...formData,
      reservationId: id,
      selectedTables: selectedTables,
      totalPrice: calculateTotalPrice(),
      selectedTableNumbers: selectedTables.map(t => t.number)
    };
    
    console.log('Reservation data:', reservationData);
    
    // Simulate API call
    setTimeout(() => {
      setReservationSuccess(true);
      
      // Reset form after successful reservation
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '18:00',
        guests: '2',
        occasion: '',
        specialRequests: '',
        tablePreference: 'standard'
      });
      
      // Reset table selection
      setSelectedTables([]);
      setShowTableBooking(false);
      
      // Scroll to confirmation
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Confetti effect
      createConfetti();
    }, 1000);
  };

  // Confetti effect function
  const createConfetti = () => {
    const colors = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        top: -20px;
        left: ${Math.random() * 100}vw;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        opacity: ${Math.random() * 0.5 + 0.5};
        z-index: 9999;
        pointer-events: none;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
      `;
      
      document.body.appendChild(confetti);
      
      setTimeout(() => {
        if (confetti.parentNode) {
          confetti.parentNode.removeChild(confetti);
        }
      }, 3000);
    }
    
    // Add confetti animation styles
    const style = document.createElement('style');
    style.textContent = `
      @keyframes confettiFall {
        0% {
          transform: translateY(0) rotate(0deg);
        }
        100% {
          transform: translateY(100vh) rotate(${Math.random() * 360}deg);
        }
      }
    `;
    document.head.appendChild(style);
    setTimeout(() => document.head.removeChild(style), 3000);
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get tomorrow's date for min attribute
  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Get max date (90 days from now)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 90);
    return maxDate.toISOString().split('T')[0];
  };

  // Get occasion emoji
  const getOccasionEmoji = (occasion) => {
    const emojis = {
      'birthday': '🎂',
      'anniversary': '💝',
      'date': '💑',
      'business': '💼',
      'celebration': '🎉'
    };
    return emojis[occasion] || '🎯';
  };

  // Initialize particles and effects
  useEffect(() => {
    // Create particles
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer) {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.background = Math.random() > 0.5 ? 'var(--primary)' : 'var(--secondary)';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = Math.random() * 10 + 15 + 's';
        particlesContainer.appendChild(particle);
      }
    }

    // Custom cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    
    if (cursorDot && cursorRing) {
      const moveCursor = (e) => {
        cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      };
      
      const handleMouseDown = () => {
        cursorRing.style.width = '20px';
        cursorRing.style.height = '20px';
      };
      
      const handleMouseUp = () => {
        cursorRing.style.width = '30px';
        cursorRing.style.height = '30px';
      };
      
      document.addEventListener('mousemove', moveCursor);
      document.addEventListener('mousedown', handleMouseDown);
      document.addEventListener('mouseup', handleMouseUp);
      
      // Add hover effects to interactive elements
      const interactiveElements = document.querySelectorAll('button, input, select, .table-seat, .info-card-moving');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursorRing.style.width = '40px';
          cursorRing.style.height = '40px';
          cursorRing.style.borderColor = 'var(--accent)';
        });
        
        el.addEventListener('mouseleave', () => {
          cursorRing.style.width = '30px';
          cursorRing.style.height = '30px';
          cursorRing.style.borderColor = 'var(--primary)';
        });
      });

      return () => {
        document.removeEventListener('mousemove', moveCursor);
        document.removeEventListener('mousedown', handleMouseDown);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, []);

  return (
    <div className="reservation-page">
      {/* Background Video */}
      <video autoPlay muted loop className="background-video">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-restaurant-tables-and-interior-3195-large.mp4" type="video/mp4" />
      </video>
      
      {/* Animated Background Elements */}
      <div className="bg-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>
      
      {/* Particles Background */}
      <div className="particles"></div>
      
      {/* Custom Cursor */}
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>

      {/* Welcome Section */}
<section className="reservation-welcome">
  <div className="container">
    <h1>
      <span className="triple-color-heading">
        <span className="word">Reserve</span>
        <span className="word">Your</span>
        <span className="word">Table</span>
      </span>
    </h1>
    <p className="welcome-text">
      Experience culinary excellence in an intimate setting. Book your exclusive dining experience with us.
    </p>
  </div>
</section>

      <div className="container">
        {/* Marquee Bar */}
        <div className="marquee-bar">
          <div className="marquee-content">
            {[
              { icon: '🎯', text: 'Book now & get 20% off on weekend dinners!' },
              { icon: '⭐', text: 'Special offer: Free dessert for birthday celebrations!' },
              { icon: '🚗', text: 'Complimentary valet parking for VIP tables' },
              { icon: '🎉', text: 'Happy Hour: 5-7 PM with 30% off drinks' },
              { icon: '👨‍🍳', text: 'Chef special menu available for reservations made 48+ hours in advance' }
            ].map((item, index) => (
              <div key={index} className="notification-item">
                <span className="notification-icon">{item.icon}</span>
                <span className="notification-text">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Info Cards */}
        <div className="floating-info-container">
          <div className="floating-info-card" onClick={() => setShowTableBooking(!showTableBooking)}>
            <div className="floating-header">
              <span className="floating-icon">🎯</span>
              <h4>Table Selection</h4>
            </div>
            <p className="floating-content">Click here to choose your specific table like bus seat booking</p>
          </div>
          
          <div className="floating-info-card" onClick={() => document.querySelector('.reservation-form-container')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="floating-header">
              <span className="floating-icon">⚡</span>
              <h4>Quick Booking</h4>
            </div>
            <p className="floating-content">Fill the form below for instant reservation confirmation</p>
          </div>
          
          <div className="floating-info-card">
            <div className="floating-header">
              <span className="floating-icon">🎁</span>
              <h4>Special Offers</h4>
            </div>
            <p className="floating-content">Mention "CELEBRATE50" for 50% off on special occasions</p>
          </div>
        </div>

        {/* Success Message */}
        {reservationSuccess && (
          <div className="reservation-success">
            <div className="success-card">
              <div className="success-icon">🎉</div>
              <h2>Reservation Confirmed!</h2>
              <p className="reservation-id">Your reservation ID: <strong>{reservationId}</strong></p>
              {selectedTables.length > 0 && (
                <p className="reservation-tables">
                  Selected Tables: {selectedTables.map(t => t.number).join(', ')}
                </p>
              )}
              <p>A confirmation email has been sent to your inbox.</p>
              <button 
                className="success-btn"
                onClick={(e) => {
                  handleButtonClick(e);
                  setReservationSuccess(false);
                }}
                onMouseEnter={playHoverSound}
              >
                Make Another Reservation
              </button>
            </div>
          </div>
        )}

        {/* Table Booking Toggle Button */}
        <div className="table-booking-toggle">
          <button 
            className={`toggle-btn ${showTableBooking ? 'active' : ''}`}
            onClick={(e) => {
              handleButtonClick(e);
              setShowTableBooking(!showTableBooking);
            }}
            onMouseEnter={playHoverSound}
          >
            <span className="btn-content">
              {showTableBooking ? '🙈 Hide Table Selection' : '🎯 Choose Specific Table'}
            </span>
            <span className="btn-arrow">
              {showTableBooking ? '▲' : '▼'}
            </span>
          </button>
          <p className="toggle-note">
            {showTableBooking 
              ? 'Click on available tables to select your preferred seating'
              : 'Click to choose specific tables like bus seat booking'
            }
          </p>
        </div>

        {/* Table Booking Section */}
        {showTableBooking && (
          <div className="table-booking-section">
            <div className="booking-header">
              <h2>Select Your Table</h2>
              <p>Click on available tables to select. Green tables are available, red are booked.</p>
            </div>

            {/* Legend */}
            <div className="seat-legend">
              <div className="legend-item">
                <div className="legend-color available-color"></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="legend-color selected-color"></div>
                <span>Selected</span>
              </div>
              <div className="legend-item">
                <div className="legend-color booked-color"></div>
                <span>Booked</span>
              </div>
              <div className="legend-item">
                <div className="legend-color reserved-color"></div>
                <span>Reserved</span>
              </div>
              <div className="legend-item">
                <div className="legend-color window-color"></div>
                <span>Window View</span>
              </div>
            </div>

            {/* Restaurant Layout */}
            <div className="restaurant-layout">
              <div className="entrance-door">
                ENTRANCE
              </div>
              
              <div className="floor-plan">
                <div className="window-area"></div>
                
                <div className="tables-container">
                  {/* Window Tables Section */}
                  {renderTableSection('Window View', 'window')}

                  {/* Center Tables Section */}
                  {renderTableSection('Main Dining', 'main')}

                  {/* VIP Section */}
                  <div className="private-area">
                    {renderTableSection('VIP Lounge', 'vip')}
                  </div>

                  {/* Bar Section */}
                  {renderTableSection('Bar Counter', 'bar')}
                </div>
                
                <div className="kitchen-area">
                  <i className="fas fa-utensils"></i> KITCHEN
                </div>
              </div>
            </div>

            {/* Selected Tables Summary */}
            {selectedTables.length > 0 && (
              <div className="selected-table-summary">
                <div className="summary-header">
                  <i className="fas fa-check-circle"></i>
                  <span>Selected Tables</span>
                </div>
                
                <div className="summary-details">
                  <div className="detail-item">
                    <span className="detail-label">Tables Selected:</span>
                    <span className="detail-value">{selectedTables.length}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Table Numbers:</span>
                    <span className="detail-value">
                      {selectedTables.map(t => t.number).join(', ')}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Total Capacity:</span>
                    <span className="detail-value">
                      {selectedTables.reduce((sum, table) => sum + table.capacity, 0)} seats
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Required Capacity:</span>
                    <span className="detail-value">
                      {formData.guests || '0'} guests
                    </span>
                  </div>
                </div>
                
                <div className="total-amount">
                  <span>Table Selection Fee:</span>
                  <span>${calculateTotalPrice()}</span>
                </div>
              </div>
            )}

            {/* Booking Controls */}
            <div className="booking-controls">
              <button 
                className="control-btn secondary"
                onClick={(e) => {
                  handleButtonClick(e);
                  setSelectedTables([]);
                }}
                disabled={selectedTables.length === 0}
                onMouseEnter={playHoverSound}
              >
                <i className="fas fa-times"></i> Clear Selection
              </button>
              
              <button 
                className="control-btn primary"
                onClick={(e) => {
                  handleButtonClick(e);
                  if (selectedTables.length === 0) {
                    alert('Please select at least one table');
                  } else {
                    document.querySelector('.reservation-form-container')?.scrollIntoView({ 
                      behavior: 'smooth' 
                    });
                  }
                }}
                onMouseEnter={playHoverSound}
              >
                <i className="fas fa-arrow-right"></i> Continue with Selected Tables
              </button>
            </div>
          </div>
        )}

        {/* Information Cards */}
        <div className="info-cards-container">
          <div className="info-card-moving">
            <h3><span className="icon">⏰</span> Operating Hours</h3>
            <p><strong>Tuesday - Thursday:</strong> 5:00 PM - 10:00 PM</p>
            <p><strong>Friday - Saturday:</strong> 5:00 PM - 11:00 PM</p>
            <p><strong>Sunday:</strong> 4:00 PM - 9:00 PM</p>
            <p><strong>Monday:</strong> Closed</p>
          </div>

          <div className="info-card-moving">
            <h3><span className="icon">⭐</span> Special Features</h3>
            <ul className="tips-list">
              <li>Personalized menu consultation</li>
              <li>Complimentary welcome drink</li>
              <li>Priority valet parking</li>
              <li>Dedicated server for your table</li>
              <li>Customized dessert for special occasions</li>
            </ul>
          </div>

          <div className="info-card-moving">
            <h3><span className="icon">📋</span> Reservation Tips</h3>
            <ul className="tips-list">
              <li>Book at least 48 hours in advance for weekends</li>
              <li>Mention special occasions for surprise treats</li>
              <li>Arrive 15 minutes early for best seating</li>
              <li>Dress code: Smart casual</li>
              <li>Cancellations within 24 hours may incur a fee</li>
            </ul>
          </div>
        </div>

        {/* Reservation Form */}
        <div className="reservation-form-container">
          <h2 className="form-title">Book Your Experience</h2>
          
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="guests">Number of Guests *</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6">6 People</option>
                  <option value="7+">7+ People (Contact us)</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Reservation Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getTomorrow()}
                  max={getMaxDate()}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Preferred Time *</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  {availableTimes.map(time => (
                    <option key={time} value={time}>
                      {time} {parseInt(time.split(':')[0]) >= 12 ? 'PM' : 'AM'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="occasion">Special Occasion</label>
                <div className="occasion-select">
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                  >
                    <option value="">Select an occasion (optional)</option>
                    <option value="birthday">🎂 Birthday</option>
                    <option value="anniversary">💝 Anniversary</option>
                    <option value="date">💑 Romantic Date</option>
                    <option value="business">💼 Business Dinner</option>
                    <option value="celebration">🎉 Celebration</option>
                  </select>
                  {formData.occasion && (
                    <span className="occasion-emoji">
                      {getOccasionEmoji(formData.occasion)}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="tablePreference">Table Preference</label>
                <select
                  id="tablePreference"
                  name="tablePreference"
                  value={formData.tablePreference}
                  onChange={handleChange}
                >
                  <option value="standard">Standard Table</option>
                  <option value="window">Window View</option>
                  <option value="booth">Private Booth</option>
                  <option value="terrace">Terrace (Seasonal)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">
                Special Requests or Dietary Restrictions
              </label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any allergies, dietary restrictions, or special requests..."
                rows="4"
              />
            </div>

            {selectedTables.length > 0 && (
              <div className="selected-tables-summary">
                <h4>Selected Tables Summary</h4>
                <div className="tables-list">
                  {selectedTables.map(table => (
                    <div key={table.id} className="table-item">
                      <span>Table {table.number} ({table.capacity} seats)</span>
                      <span>${table.price}</span>
                    </div>
                  ))}
                  <div className="table-total">
                    <span>Total Table Fee:</span>
                    <span>${calculateTotalPrice()}</span>
                  </div>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="submit-btn"
              onClick={handleButtonClick}
              onMouseEnter={playHoverSound}
            >
              <span className="btn-text">Confirm Reservation</span>
              <span className="btn-icon">✨</span>
            </button>

            <p className="form-note">
              * Required fields. {showTableBooking && 'Table selection fee is additional to meal charges. '}
              We'll contact you within 2 hours to confirm your reservation.
            </p>
          </form>
        </div>

        {/* Live Availability Section */}
        <div className="availability-section">
          <h3 className="availability-title">
            <span className="icon">📅</span> Live Availability This Week
          </h3>
          <div className="availability-grid">
            {['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day, index) => (
              <div key={day} className="availability-card">
                <div className="day-header">{day}</div>
                <div className="availability-status">
                  {index > 2 ? 'Limited' : 'Good'}
                </div>
                <div className="time-slots">
                  {index > 2 ? '6:30 PM, 9:00 PM' : 'Multiple slots available'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;