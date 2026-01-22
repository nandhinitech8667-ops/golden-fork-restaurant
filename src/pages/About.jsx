import React, { useState, useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
  const [flippedCards, setFlippedCards] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [goldenParticles, setGoldenParticles] = useState([]);
  const [activeGoldenItem, setActiveGoldenItem] = useState(null);
  const aboutRef = useRef(null);
  const particleInterval = useRef(null);

  const teamMembers = [
    { id: 1, name: 'Chef Marco Rossi', role: 'Head Chef', image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&h=400&fit=crop', experience: '15+ years', specialty: 'Italian Cuisine', quote: 'Food is memory. Every dish tells a story.', skills: ['Italian Mastery', 'Menu Design', 'Team Leadership'], awards: '2021 Chef of the Year' },
    { id: 2, name: 'Sophia Chen', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop', experience: '10+ years', specialty: 'French Patisserie', quote: 'Desserts should be dreams you can taste.', skills: ['French Pastry', 'Chocolate Art', 'Sugar Craft'], awards: 'Best Pastry Chef 2022' },
    { id: 3, name: 'James Wilson', role: 'Sommelier', image: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=400&h=400&fit=crop', experience: '12+ years', specialty: 'Wine Pairing', quote: 'Wine is the poetry of the earth.', skills: ['Wine Selection', 'Food Pairing', 'Cellar Management'], awards: 'Wine Excellence Award 2020' },
    { id: 4, name: 'Maria Garcia', role: 'Restaurant Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop', experience: '8+ years', specialty: 'Guest Experience', quote: 'Every guest deserves a memorable journey.', skills: ['Service Excellence', 'Event Planning', 'Staff Training'], awards: 'Hospitality Award 2023' },
  ];

  const achievements = [
    { year: '2023', title: 'Michelin Star', description: 'Awarded our first Michelin Star', icon: '⭐', color: '#FFD700' },
    { year: '2022', title: 'Best Fine Dining', description: 'Recognized as Best Fine Dining Restaurant', icon: '🏆', color: '#C0C0C0' },
    { year: '2021', title: 'Chef of the Year', description: 'Head Chef Marco Rossi awarded Chef of the Year', icon: '👨‍🍳', color: '#FF6B6B' },
    { year: '2020', title: 'Wine Excellence', description: 'Awarded for outstanding wine selection', icon: '🍷', color: '#8B4513' },
  ];

  const stats = [
    { number: '5000+', label: 'Happy Guests', icon: '😊' },
    { number: '100+', label: 'Signature Dishes', icon: '🍽️' },
    { number: '50+', label: 'Awards Won', icon: '🏅' },
    { number: '12', label: 'Years of Excellence', icon: '📅' },
  ];

  // Generate golden particles
  const generateGoldenParticle = () => {
    return {
      id: Date.now() + Math.random(),
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    };
  };

  // Toggle flip card with golden effect
  const toggleFlip = (id) => {
    setFlippedCards(prev => 
      prev.includes(id) 
        ? prev.filter(cardId => cardId !== id)
        : [...prev, id]
    );
    
    // Add golden particles when flipping
    const newParticles = Array(10).fill().map(() => generateGoldenParticle());
    setGoldenParticles(prev => [...prev, ...newParticles]);
  };

  // Auto-rotate timeline
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTimeline((prev) => (prev + 1) % achievements.length);
      // Generate particles on timeline change
      const newParticles = Array(5).fill().map(() => generateGoldenParticle());
      setGoldenParticles(prev => [...prev.slice(-50), ...newParticles]);
    }, 4000);
    return () => clearInterval(interval);
  }, [achievements.length]);

  // Handle golden particle effects
  useEffect(() => {
    particleInterval.current = setInterval(() => {
      setGoldenParticles(prev => {
        // Remove old particles
        const filtered = prev.filter(p => Date.now() - p.id < 5000);
        // Add some new random particles
        if (filtered.length < 20 && Math.random() > 0.7) {
          return [...filtered, generateGoldenParticle()];
        }
        return filtered;
      });
    }, 1000);

    return () => clearInterval(particleInterval.current);
  }, []);

  // Handle scroll animation
  useEffect(() => {
    const handleScroll = () => {
      if (aboutRef.current) {
        const scrollTop = window.pageYOffset;
        const elementOffset = aboutRef.current.offsetTop;
        const elementHeight = aboutRef.current.offsetHeight;
        const windowHeight = window.innerHeight;
        
        const progress = Math.min(100, Math.max(0, 
          ((scrollTop - elementOffset + windowHeight) / elementHeight) * 100
        ));
        setScrollProgress(progress);
        
        // Generate particles on scroll
        if (scrollTop % 100 < 10) {
          const newParticles = Array(3).fill().map(() => generateGoldenParticle());
          setGoldenParticles(prev => [...prev.slice(-50), ...newParticles]);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="about-page" ref={aboutRef}>
      {/* Golden Particle Background */}
      <div className="golden-particles-container">
        {goldenParticles.map(particle => (
          <div
            key={particle.id}
            className="golden-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          >
            <div className="particle-glow"></div>
          </div>
        ))}
      </div>

      {/* Golden Glow Background */}
      <div className="golden-glow-background">
        <div className="golden-glow glow-1"></div>
        <div className="golden-glow glow-2"></div>
        <div className="golden-glow glow-3"></div>
      </div>

      {/* Animated background elements */}
      <div className="background-elements">
        <div className="floating-element element-1 animate-golden-spin">🍽️</div>
        <div className="floating-element element-2 animate-golden-pulse">✨</div>
        <div className="floating-element element-3 animate-golden-shimmer">🌟</div>
        <div className="floating-element element-4 animate-golden-bounce">🥂</div>
        <div className="floating-element element-5 animate-golden-float">🍷</div>
      </div>

      {/* Golden Scroll Progress */}
      <div className="scroll-progress golden-scroll" style={{ width: `${scrollProgress}%` }}>
        <div className="scroll-glow"></div>
      </div>

      {/* Hero Section with golden effect */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="golden-dust-overlay"></div>
        
        {/* Golden Title Effect */}
        <div className="golden-title-effect">
          <div className="golden-sparkle"></div>
          <div className="golden-sparkle"></div>
          <div className="golden-sparkle"></div>
        </div>

        <div className="container">
          <h1 className="about-title animate-golden-pop">
            Our <span className="golden-text">Story</span>
            <div className="golden-underline">
              <div className="golden-underline-glow"></div>
            </div>
          </h1>
          <p className="about-subtitle animate-golden-slide-up">
            A journey of culinary <span className="golden-highlight">excellence</span> since 2010
          </p>
          
          {/* Golden Fork Animation */}
          <div className="golden-fork-animation">
            <div className="fork-icon animate-golden-rotate">🍴</div>
            <div className="fork-glow"></div>
          </div>
          
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-item animate-golden-stat"
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setActiveGoldenItem(index)}
                onMouseLeave={() => setActiveGoldenItem(null)}
              >
                <div className="stat-icon-wrapper">
                  <div className="golden-icon-ring">
                    <div className="stat-icon golden-floating">{stat.icon}</div>
                  </div>
                  {activeGoldenItem === index && (
                    <div className="golden-hover-glow"></div>
                  )}
                </div>
                <div className="stat-number golden-counter">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="golden-stat-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        {/* Animated Timeline Section with Golden Effects */}
        <section className="timeline-section">
          <h2 className="section-title animate-golden-slide-left">
            Our <span className="golden-gradient-text">Golden Journey</span>
            <div className="golden-underline-small"></div>
          </h2>
          
          <div className="timeline-container">
            <div className="golden-timeline-line">
              <div className="timeline-glow"></div>
            </div>
            
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className={`timeline-item ${index === activeTimeline ? 'active golden-active' : ''}`}
                onMouseEnter={() => setActiveTimeline(index)}
                onClick={() => setActiveTimeline(index)}
              >
                <div 
                  className="timeline-dot golden-dot"
                  style={{ backgroundColor: achievement.color }}
                >
                  <span className="timeline-icon animate-golden-spin">{achievement.icon}</span>
                  {index === activeTimeline && (
                    <div className="golden-dot-glow"></div>
                  )}
                </div>
                <div className="timeline-content animate-golden-slide-right">
                  <div className="timeline-year golden-year">{achievement.year}</div>
                  <h3 className="timeline-title golden-title">{achievement.title}</h3>
                  <p className="timeline-description">{achievement.description}</p>
                  <div className="timeline-golden-sparkles">
                    <span className="golden-sparkle-small">✨</span>
                    <span className="golden-sparkle-small">✨</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Story Section with Golden Effects */}
        <section className="story-section golden-section">
          <div className="story-content animate-golden-fade-in">
            <h2 className="animate-golden-slide-left">
              The <span className="golden-gradient-text">Golden Fork</span> Journey
              <div className="title-underline animate-golden-expand"></div>
            </h2>
            <p className="story-text animate-golden-slide-up">
              Founded in 2010 by culinary visionary Chef Marco Rossi, The Golden Fork began as a dream to create an intimate dining experience where every meal tells a story. Our commitment to excellence has been recognized worldwide with numerous awards and accolades.
            </p>
            
            {/* Golden Quote */}
            <div className="golden-quote">
              <span className="quote-start animate-golden-pulse">"</span>
              <p className="quote-text">Where every meal is a golden moment</p>
              <span className="quote-end animate-golden-pulse">"</span>
            </div>
            
            <div className="interactive-buttons">
              <button className="interactive-btn golden-btn animate-golden-shimmer">
                <span className="btn-icon golden-icon">📜</span>
                <span className="btn-text">View Our Menu</span>
                <div className="golden-btn-glow"></div>
              </button>
              <button className="interactive-btn golden-btn-secondary animate-golden-pulse">
                <span className="btn-icon golden-icon">📸</span>
                <span className="btn-text">Photo Gallery</span>
                <div className="golden-btn-glow"></div>
              </button>
            </div>
          </div>
          
          <div className="story-image animate-golden-slide-right">
            <div className="image-frame golden-frame hover-golden-3d">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&h=400&fit=crop" 
                alt="Restaurant interior" 
                className="hover-golden-zoom"
              />
              <div className="golden-image-glow"></div>
              <div className="golden-image-overlay"></div>
            </div>
          </div>
        </section>

        {/* Golden Flip Cards Team Section */}
        <section className="team-section golden-section">
          <h2 className="section-title animate-golden-slide-left">
            Meet Our <span className="golden-gradient-text">Dream Team</span>
            <div className="flip-instruction animate-golden-pulse">
              <span className="flip-hint golden-hint">👆 Tap cards for golden reveal</span>
            </div>
          </h2>
          <p className="section-subtitle animate-golden-slide-up">
            Discover the golden talent behind our culinary excellence
          </p>
          
          <div className="team-flip-container">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id} 
                className={`flip-card golden-flip-card ${flippedCards.includes(member.id) ? 'flipped golden-flipped' : ''}`}
                onClick={() => toggleFlip(member.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setActiveGoldenItem(`card-${member.id}`)}
                onMouseLeave={() => setActiveGoldenItem(null)}
              >
                {/* Golden flip border effect */}
                <div className="golden-flip-border"></div>
                
                <div className="flip-card-inner">
                  {/* Front of Card with Golden Effects */}
                  <div className="flip-card-front golden-card-front">
                    <div className="member-image">
                      <img src={member.image} alt={member.name} />
                      <div className="golden-image-filter"></div>
                      <div className="member-badge golden-badge animate-golden-shake">
                        <span className="badge-text">Tap for Golden Details</span>
                      </div>
                      <div className="image-hover-effect golden-hover-effect"></div>
                    </div>
                    <div className="member-info">
                      <h3 className="golden-name">{member.name}</h3>
                      <p className="member-role golden-role">{member.role}</p>
                      <div className="member-experience golden-experience">
                        <span className="exp-icon animate-golden-spin">⏳</span>
                        {member.experience}
                      </div>
                      <div className="flip-indicator">
                        <span className="flip-arrow animate-golden-spin">🔄</span>
                        <span className="flip-text golden-text">Click to reveal golden details</span>
                      </div>
                    </div>
                  </div>

                  {/* Back of Card with Golden Glow */}
                  <div className="flip-card-back golden-card-back">
                    <div className="golden-back-glow"></div>
                    <div className="back-content">
                      <div className="back-header">
                        <h3 className="golden-name-glow">{member.name}</h3>
                        <p className="back-role golden-role-glow">{member.role}</p>
                      </div>
                      
                      <div className="member-quote golden-quote-card">
                        <span className="quote-icon animate-golden-pulse">❝</span>
                        <p className="golden-quote-text">{member.quote}</p>
                        <span className="quote-icon animate-golden-pulse">❞</span>
                      </div>
                      
                      <div className="specialty-section golden-specialty">
                        <div className="specialty-title">
                          <span className="specialty-icon animate-golden-spin">🎯</span>
                          <span>Specialty</span>
                        </div>
                        <p className="specialty-text golden-text">{member.specialty}</p>
                      </div>
                      
                      <div className="skills-section golden-skills">
                        <div className="skills-title">
                          <span className="skills-icon animate-golden-bounce">💪</span>
                          <span>Golden Skills</span>
                        </div>
                        <div className="skills-list">
                          {member.skills.map((skill, index) => (
                            <span 
                              key={index} 
                              className="skill-tag golden-tag animate-golden-pop" 
                              style={{ animationDelay: `${index * 0.1}s` }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="awards-section golden-awards">
                        <div className="awards-title">
                          <span className="awards-icon animate-golden-bounce">🏆</span>
                          <span>Golden Award</span>
                        </div>
                        <p className="awards-text golden-award-text">{member.awards}</p>
                      </div>
                      
                      <div className="flip-back-hint">
                        <span className="back-hint-icon">👆</span>
                        <span>Tap to return</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Animated Golden Stats */}
        <section className="animated-stats golden-stats-section">
          <div className="golden-stats-background"></div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="animated-stat-item golden-stat-item"
                data-count={stat.number}
                onMouseEnter={() => setActiveGoldenItem(`stat-${index}`)}
                onMouseLeave={() => setActiveGoldenItem(null)}
              >
                <div className="stat-icon-wrapper animate-golden-spin-slow">
                  <div className="golden-icon-frame">{stat.icon}</div>
                  {activeGoldenItem === `stat-${index}` && (
                    <div className="golden-stat-sparkles">
                      <span className="sparkle">✨</span>
                      <span className="sparkle">✨</span>
                    </div>
                  )}
                </div>
                <div className="stat-content">
                  <div className="animated-number golden-number">{stat.number}</div>
                  <div className="animated-label golden-label">{stat.label}</div>
                </div>
                <div className="golden-stat-halo"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Golden CTA Section */}
        <section className="about-cta golden-cta animate-golden-fade-in">
          <div className="golden-cta-background"></div>
          <div className="golden-cta-glow"></div>
          
          <h2 className="animate-golden-slide-left">
            Ready for a <span className="golden-text-glow">Golden</span> Experience?
          </h2>
          <p className="animate-golden-slide-up">
            Join us for a culinary journey that celebrates passion, innovation, and golden excellence.
          </p>
          
          {/* Golden Utensils Animation */}
          <div className="golden-utensils">
            <span className="utensil animate-golden-float">🍴</span>
            <span className="utensil animate-golden-float">🍷</span>
            <span className="utensil animate-golden-float">🍽️</span>
          </div>
          
          <div className="cta-buttons">
            <button className="cta-btn golden-cta-btn animate-golden-shimmer">
              <span className="btn-icon">✨</span>
              <span className="btn-text">Reserve Your Golden Table</span>
              <div className="golden-btn-sparkle"></div>
            </button>
            <button className="cta-btn golden-cta-btn-secondary animate-golden-pulse">
              <span className="btn-icon">👑</span>
              <span className="btn-text">Golden Membership</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;