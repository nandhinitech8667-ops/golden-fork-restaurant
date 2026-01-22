import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuredDishes = [
    { id: 1, name: 'Truffle Pasta', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=500&fit=crop' },
    { id: 2, name: 'Grilled Salmon', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=500&fit=crop' },
    { id: 3, name: 'Molten Cake', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=500&fit=crop' },
    { id: 4, name: 'Signature Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=500&fit=crop' },
    { id: 5, name: "Chef's Salad", image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=500&fit=crop' },
  ];

  const specialties = [
    { id: 1, name: 'Signature Pasta', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop', class: 'large' },
    { id: 2, name: 'Grilled Salmon', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', class: 'medium' },
    { id: 3, name: 'Molten Cake', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300&h=300&fit=crop', class: 'small' },
    { id: 4, name: "Chef's Salad", image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&h=300&fit=crop', class: 'wide' },
    { id: 5, name: 'Gourmet Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=500&fit=crop', class: 'tall' },
    { id: 6, name: 'Dessert Delight', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop', class: 'medium' },
    { id: 7, name: 'Warm Soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=300&fit=crop', class: 'small' },
    { id: 8, name: 'Grilled Steak', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&h=300&fit=crop', class: 'wide' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="golden-rotating-text">
              The Golden Fork
              <span className="fork-icon">🍴</span>
            </span>
          </h1>
          <p className="hero-subtitle">Elegant dining • Seasonal menus • Memorable evenings</p>
          <div className="btn-group">
            <Link to="/menu" className="btn btn-primary">Explore Menu</Link>
            <Link to="/reservations" className="btn btn-outline">Reserve a Table</Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Dishes</h2>
          <div className="dishes-scroll">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} />
                </div>
                <div className="dish-name">{dish.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title text-center">Our Specialties</h2>
          <div className="specialties-grid">
            {specialties.map((item) => (
              <div key={item.id} className={`specialty-item ${item.class}`}>
                <img src={item.image} alt={item.name} />
                <div className="specialty-overlay">
                  <h3>{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2 className="section-title">Ready to Experience Fine Dining?</h2>
          <p className="cta-text">Book your table today for an unforgettable culinary journey</p>
          <Link to="/reservations" className="btn btn-primary cta-btn">
            Make a Reservation
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;