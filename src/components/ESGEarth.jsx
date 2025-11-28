import React, { useEffect, useRef, useState } from 'react';

const ESGEarth = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [clickedSatellite, setClickedSatellite] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      
      container.style.setProperty('--mouse-x', `${x}deg`);
      container.style.setProperty('--mouse-y', `${y}deg`);
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSatelliteClick = (satellite) => {
    setClickedSatellite(satellite);
    setTimeout(() => setClickedSatellite(null), 2000);
  };

  const getSatelliteInfo = (type) => {
    const info = {
      E: { title: 'Environmental', desc: 'Climate action & sustainability' },
      S: { title: 'Social', desc: 'Community impact & welfare' },
      G: { title: 'Governance', desc: 'Ethics & transparency' }
    };
    return info[type];
  };

  return (
    <div 
      ref={containerRef} 
      className={`esg-earth-container ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="earth">
        <div className="earth-core"></div>
        <div className="earth-surface"></div>
        <div className="earth-atmosphere"></div>
        
        {/* ESG Orbiting Elements */}
        {['E', 'S', 'G'].map((letter, index) => (
          <div key={letter} className={`orbit orbit-${index + 1}`}>
            <div 
              className={`satellite esg-${letter.toLowerCase()} ${clickedSatellite === letter ? 'clicked' : ''}`}
              onClick={() => handleSatelliteClick(letter)}
            >
              {letter}
            </div>
          </div>
        ))}
        
        {/* Floating ESG Icons */}
        {[
          { icon: '🌱', label: 'Sustainability' },
          { icon: '♻️', label: 'Circular Economy' },
          { icon: '🤝', label: 'Social Impact' },
          { icon: '⚖️', label: 'Governance' },
          { icon: '🌍', label: 'Global Reach' },
          { icon: '💚', label: 'Green Future' },
          { icon: '⚡', label: 'Clean Energy' },
          { icon: '🏭', label: 'Industry 4.0' }
        ].map((item, index) => (
          <div 
            key={index}
            className={`floating-icon icon-${index + 1}`}
            onClick={() => handleSatelliteClick(item.icon)}
            title={item.label}
          >
            {item.icon}
          </div>
        ))}
        
        {/* Data Streams */}
        <div className="data-streams">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={`data-stream stream-${i + 1}`} />
          ))}
        </div>
        
        {/* Connection Lines */}
        <div className="connection-lines">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={`connection-line line-${i + 1}`} />
          ))}
        </div>
        
        {/* Floating Particles */}
        <div className="floating-particles">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className={`particle particle-${i + 1}`} />
          ))}
        </div>
        
        {/* Energy Waves */}
        <div className="energy-waves">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className={`energy-wave wave-${i + 1}`} />
          ))}
        </div>
      </div>
      
      {/* Pulse Rings */}
      <div className="pulse-ring ring-1"></div>
      <div className="pulse-ring ring-2"></div>
      <div className="pulse-ring ring-3"></div>
      
      {/* Info Tooltip */}
      {clickedSatellite && ['E', 'S', 'G'].includes(clickedSatellite) && (
        <div className="satellite-info">
          <h4>{getSatelliteInfo(clickedSatellite).title}</h4>
          <p>{getSatelliteInfo(clickedSatellite).desc}</p>
        </div>
      )}
    </div>
  );
};

export default ESGEarth;