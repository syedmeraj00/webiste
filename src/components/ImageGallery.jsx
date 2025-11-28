import React, { useState, useEffect } from 'react';
import DashboardImg from '../images/Dashboard.png';
import AnalyticsImg from '../images/Analytics.png';
import DataEntryImg from '../images/Data Entry.png';
import ReportsImg from '../images/Reports.png';
import ComplianceImg from '../images/compliance.png';
import LoginImg from '../images/Login.png';

const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const images = [
    {
      id: 1,
      src: DashboardImg,
      alt: 'Dashboard Overview',
      category: 'dashboard',
      title: 'ESG Dashboard',
      description: 'Comprehensive overview of all ESG metrics and key performance indicators'
    },
    {
      id: 2,
      src: AnalyticsImg,
      alt: 'Analytics View',
      category: 'analytics',
      title: 'Advanced Analytics',
      description: 'Deep dive into environmental impact data with interactive charts'
    },
    {
      id: 3,
      src: DataEntryImg,
      alt: 'Data Entry Interface',
      category: 'data',
      title: 'Data Management',
      description: 'Streamlined data entry and management interface'
    },
    {
      id: 4,
      src: ReportsImg,
      alt: 'Reporting Features',
      category: 'reports',
      title: 'ESG Reports',
      description: 'Generate detailed compliance and sustainability reports'
    },
    {
      id: 5,
      src: ComplianceImg,
      alt: 'Compliance Dashboard',
      category: 'compliance',
      title: 'Compliance Tracking',
      description: 'Monitor regulatory compliance across multiple frameworks'
    },
    {
      id: 6,
      src: LoginImg,
      alt: 'Login Interface',
      category: 'auth',
      title: 'Secure Access',
      description: 'Enterprise-grade authentication and user management'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Features' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'data', label: 'Data Entry' },
    { id: 'reports', label: 'Reports' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'auth', label: 'Authentication' }
  ];

  const filteredImages = currentCategory === 'all' 
    ? images 
    : images.filter(img => img.category === currentCategory);

  // Auto-advance images every 3 seconds
  useEffect(() => {
    if (!isAutoPlaying || filteredImages.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => {
        const nextIndex = (prev + 1) % filteredImages.length;
        console.log('Auto-advancing to image:', nextIndex + 1);
        return nextIndex;
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, [filteredImages.length, isAutoPlaying]);

  // Reset index when category changes
  useEffect(() => {
    console.log('Category changed to:', currentCategory);
    setCurrentImageIndex(0);
  }, [currentCategory]);

  // Debug current state
  useEffect(() => {
    console.log('Current image index:', currentImageIndex, 'Auto-playing:', isAutoPlaying);
  }, [currentImageIndex, isAutoPlaying]);

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section className="image-gallery-section">
      <div className="container">
        <div className="gallery-header">
          <h2>Application Screenshots</h2>
          <p>Explore our intuitive ESG platform interface and powerful features</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${currentCategory === category.id ? 'active' : ''}`}
              onClick={() => setCurrentCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Auto-Play Controls */}
        <div className="gallery-controls">
          <button 
            className={`auto-play-btn ${isAutoPlaying ? 'active' : ''}`}
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          >
            {isAutoPlaying ? '⏸️ Pause' : '▶️ Play'}
          </button>
          <div className="image-counter">
            {currentImageIndex + 1} / {filteredImages.length}
          </div>
        </div>

        {/* Image Grid */}
        <div className="image-grid">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              className={`image-card ${index === currentImageIndex ? 'highlighted' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openModal(image)}
            >
              <div className="image-wrapper">
                <img src={image.src} alt={image.alt} loading="lazy" />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h4>{image.title}</h4>
                    <p>{image.description}</p>
                    <span className="view-btn">View Full Size</span>
                  </div>
                </div>
              </div>
              {index === currentImageIndex && <div className="highlight-ring"></div>}
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="close-btn" onClick={closeModal}>×</button>
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <div className="modal-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ImageGallery;