import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import './Landing.css';

const Landing = () => {
  const [currentLecturer, setCurrentLecturer] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const lecturers = [
    {
      name: 'Math & Physics',
      instructor: 'Daniel H.Phil',
      role: 'Phd, Oxford',
      image: '/lecturer-math.png'
    },
    {
      name: 'Indonesian',
      instructor: 'Ramli H.Phil',
      role: 'Phd, Oxford',
      image: '/lecturer-indonesian.png'
    },
    {
      name: 'Economics',
      instructor: 'Daniel H.Phil',
      role: 'Phd, Oxford',
      image: '/lecturer-economics.png'
    },
    {
      name: 'History',
      instructor: 'Daniel H.Phil',
      role: 'Phd, Oxford',
      image: '/lecturer-history.png'
    }
  ];

  const testimonials = [
    {
      name: 'Sonia',
      rating: 5,
      text: 'Quality products and 5 star service, the service is done with joy, and the way we are treated are the best things we can have in our trade. I really liked the service and the differentiated value.'
    },
    {
      name: 'Sonia',
      rating: 5,
      text: 'Quality products and 5 star service, the service is done with joy, and the way we are treated are the best things we can have in our trade. I really liked the service and the differentiated value.'
    }
  ];

  const nextLecturer = () => {
    setCurrentLecturer((prev) => (prev + 1) % lecturers.length);
  };

  const prevLecturer = () => {
    setCurrentLecturer((prev) => (prev - 1 + lecturers.length) % lecturers.length);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="landing-page">
      <Navbar variant="landing" />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Prepare Yourself For<br />
                Upcoming Exam!
              </h1>
              <p className="hero-description">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s!
              </p>
              <div className="hero-divider"></div>
              <button className="btn btn-primary btn-large">Login</button>
            </div>
            <div className="hero-image">
              <img src="/hero-student.png" alt="Student with books" />
            </div>
          </div>
        </div>
      </section>

      {/* Lecturers Section */}
      <section className="lecturers-section">
        <div className="container">
          <h2 className="section-title">Our Great Lecturers</h2>
          <div className="carousel-container">
            <button className="carousel-btn prev" onClick={prevLecturer} aria-label="Previous lecturer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            
            <div className="lecturers-grid">
              {lecturers.map((lecturer, index) => (
                <div 
                  key={index} 
                  className={`lecturer-card ${index === currentLecturer ? 'active' : ''}`}
                  style={{ transform: `translateX(-${currentLecturer * 100}%)` }}
                >
                  <div className="lecturer-image">
                    <img src={lecturer.image} alt={lecturer.name} />
                  </div>
                  <div className="lecturer-info">
                    <h3>{lecturer.name}</h3>
                    <p className="lecturer-instructor">{lecturer.instructor}</p>
                    <p className="lecturer-role">{lecturer.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="carousel-btn next" onClick={nextLecturer} aria-label="Next lecturer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">Popular Courses</h2>
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-image">
                <img src="/course-platform-dev.png" alt="Platform Development" />
                <button className="favorite-btn" aria-label="Add to favorites">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
              <div className="course-content">
                <h3>Specialized Platform Development #1: The Introduction</h3>
              </div>
            </div>

            <div className="course-card">
              <div className="course-image physics-board">
                <img src="/course-physics.png" alt="Physics Course" />
                <button className="favorite-btn" aria-label="Add to favorites">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
              <div className="course-content">
                <h3>Physics: Absolute Zero</h3>
              </div>
            </div>
          </div>
          <div className="text-center">
            <button className="btn btn-outline">Show More</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-image">
              <img src="/students-teachers.png" alt="Students learning" />
            </div>
            <div className="cta-text">
              <h2>Let your students learn from the best teachers!</h2>
              <button className="btn btn-primary">Contact Us</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">Clients Review</h2>
          <div className="testimonials-carousel">
            <button className="carousel-btn prev" onClick={prevTestimonial} aria-label="Previous testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index} 
                  className={`testimonial-card ${index === currentTestimonial ? 'active' : ''}`}
                >
                  <div className="testimonial-stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-quote">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" opacity="0.1">
                      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                    </svg>
                  </div>
                  <p className="testimonial-author">{testimonial.name}</p>
                </div>
              ))}
            </div>

            <button className="carousel-btn next" onClick={nextTestimonial} aria-label="Next testimonial">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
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

            <div className="footer-columns">
              <div className="footer-column">
                <h4>INSTRUCTORS</h4>
                <ul>
                  <li>Ergo Alkem</li>
                  <li>Ergo Alkem</li>
                  <li>Ergo Alkem Sudin</li>
                  <li>Alpen Verita</li>
                  <li>Alpen Verita</li>
                </ul>
              </div>

              <div className="footer-column">
                <h4>INSTRUCTORS</h4>
                <ul>
                  <li>Ergo Alkem</li>
                  <li>Ergo Alkem Sudin</li>
                  <li>Ergo Alkem Sudin</li>
                  <li>Alpen Verita</li>
                  <li>Alpen Verita</li>
                </ul>
              </div>

              <div className="footer-column">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem maiores eos ex. Egestas elit dui scelerisque enim in vulputate at magna.</p>
              </div>

              <div className="footer-column">
                <h4>ABOUT US</h4>
                <ul>
                  <li>Interest</li>
                  <li>Promo</li>
                  <li>Testimonial</li>
                  <li>About Preptime</li>
                  <li>About Preptime</li>
                  <li>About Preptime</li>
                  <li>About Preptime</li>
                </ul>
              </div>
            </div>

            <div className="footer-icons">
              <button className="footer-icon-btn" aria-label="Lightbulb">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Edit">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Tag">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Document">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Chat">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Settings">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                </svg>
              </button>
              <button className="footer-icon-btn" aria-label="Code">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
