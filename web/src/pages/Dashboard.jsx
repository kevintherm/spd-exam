import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import useCourseStore from '../store/useCourseStore';
import useMaterialStore from '../store/useMaterialStore';
import './Dashboard.css';

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const { courses, fetchCourses, isLoading: coursesLoading } = useCourseStore();
  const { materials, fetchMaterials, isLoading: materialsLoading } = useMaterialStore();

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (courses.length > 0 && activeFilter !== 'All') {
      const selectedCourse = courses.find(c => c.name === activeFilter);
      if (selectedCourse) {
        fetchMaterials(selectedCourse.id);
      }
    }
  }, [activeFilter, courses]);

  const filters = ['All', ...courses.map(course => course.name)];

  const filteredMaterials = materials.filter(material =>
    material.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    material.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <Navbar variant="dashboard" currentPage="home" />

      <div className="dashboard-container">
        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input 
              type="text" 
              placeholder="Search for..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Resume Session Carousel */}
        <div className="resume-section">
          <div className="carousel-slide">
            <img src="/resume-session.png" alt="Resume Last Session" />
            <div className="carousel-content">
              <h3>Resume Last Session</h3>
              <div className="carousel-time">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>03:23</span>
              </div>
            </div>
            <button className="play-btn" aria-label="Play">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <div className="carousel-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>

        {/* Latest Materials */}
        <div className="materials-section">
          <div className="section-header">
            <h2>Latest Materials</h2>
            <button className="see-all-btn">
              See All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Filters */}
          <div className="filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Materials Grid */}
          <div className="materials-grid">
            {materialsLoading ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
                <p>Loading materials...</p>
              </div>
            ) : filteredMaterials.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
                <p>No materials found</p>
              </div>
            ) : (
              filteredMaterials.map((material) => (
                <div key={material.id} className="material-card">
                  {material.type === 'video' ? (
                    <div className="material-image">
                      <img src={material.thumbnailUrl || '/physics-material.png'} alt={material.title} />
                      <div className="material-overlay">
                        <button className="material-play-btn" aria-label="Play video">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="material-document">
                      <div className="document-pattern">
                        <svg width="100%" height="100%" viewBox="0 0 200 200">
                          <line x1="20" y1="40" x2="120" y2="20" stroke="#10b981" strokeWidth="2" />
                          <line x1="120" y1="20" x2="180" y2="80" stroke="#10b981" strokeWidth="2" />
                          <line x1="40" y1="100" x2="140" y2="80" stroke="#10b981" strokeWidth="2" />
                          <line x1="140" y1="80" x2="160" y2="140" stroke="#10b981" strokeWidth="2" />
                          <line x1="60" y1="160" x2="160" y2="140" stroke="#10b981" strokeWidth="2" />
                        </svg>
                      </div>
                      <div className="document-info">
                        <div className="document-header">
                          <span className="document-label">LECTURE NOTES</span>
                        </div>
                        <h4>{material.title}</h4>
                        <p className="document-description">
                          {material.description || 'Course material'}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="material-info">
                    <div className="material-avatar">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div className="material-details">
                      <h3>{material.title}</h3>
                      <p className="material-professor">{material.instructor || 'Instructor'}</p>
                      <p className="material-date">
                        {material.createdAt ? new Date(material.createdAt).toLocaleDateString() : 'Recently added'}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
