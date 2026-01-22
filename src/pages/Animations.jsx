// Animations.jsx - Put this in the same folder as Home.jsx
import React, { useState, useEffect } from 'react';

const Animations = () => {
  const [showMarquee, setShowMarquee] = useState(true);
  const [positions, setPositions] = useState([
    { id: 1, text: "🔥 Special Offer!", x: 10, y: 20 },
    { id: 2, text: "🎵 Live Music", x: 80, y: 40 },
    { id: 3, text: "⭐ Rated #1", x: 15, y: 60 }
  ]);

  // Move floating info every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPositions(prev => 
        prev.map(item => ({
          ...item,
          x: Math.random() * 90,
          y: Math.random() * 90
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Add CSS styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes marquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }
      .dish-card {
        transition: transform 0.3s ease;
      }
      .dish-card:hover {
        transform: translateY(-5px);
      }
      .btn {
        transition: transform 0.3s ease;
      }
      .btn:hover {
        transform: translateY(-2px);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      {/* Marquee Banner */}
      {showMarquee && (
        <div 
          className="marquee-banner"
          onClick={() => setShowMarquee(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(90deg, #ff6b6b, #ff8e53)',
            color: 'white',
            padding: '10px',
            zIndex: 1000,
            cursor: 'pointer',
            fontWeight: 'bold',
            overflow: 'hidden',
            fontSize: '0.9rem'
          }}
        >
          <div style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            animation: 'marquee 20s linear infinite',
            paddingLeft: '100%'
          }}>
            🎉 Special Offer: 20% off on weekends! • 🎵 Live Jazz Music Every Saturday • 
            🍽️ Book Now for Exclusive Tasting Menu • ⭐ Rated #1 Fine Dining Experience •
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowMarquee(false);
            }}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Floating Info Elements */}
      {positions.map(item => (
        <div
          key={item.id}
          style={{
            position: 'fixed',
            top: `${item.y}vh`,
            left: `${item.x}vw`,
            background: 'rgba(255, 255, 255, 0.9)',
            padding: '8px 15px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: '500',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            zIndex: 999,
            transition: 'all 5s ease-in-out',
            pointerEvents: 'none',
            border: '1px solid rgba(0,0,0,0.1)',
            whiteSpace: 'nowrap'
          }}
        >
          {item.text}
        </div>
      ))}

      {/* Show Marquee Button when hidden */}
      {!showMarquee && (
        <button
          onClick={() => setShowMarquee(true)}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'linear-gradient(90deg, #ff6b6b, #ff8e53)',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '0.8rem',
            zIndex: 1000,
            animation: 'bounce 2s infinite'
          }}
        >
          🔥 View Offers
        </button>
      )}
    </>
  );
};

export default Animations;