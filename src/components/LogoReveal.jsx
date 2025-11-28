import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LogoReveal = ({ onComplete }) => {
  const [showReveal, setShowReveal] = useState(true);
  const [phase, setPhase] = useState('particles');

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('formation'), 1000);
    const timer2 = setTimeout(() => setPhase('complete'), 3500);
    const timer3 = setTimeout(() => {
      setShowReveal(false);
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  // Define circular logo structure (like a globe/orbit pattern)
  const logoPoints = [];
  const centerX = 50;
  const centerY = 50;
  
  // Outer ring
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    logoPoints.push({
      x: centerX + Math.cos(angle) * 8,
      y: centerY + Math.sin(angle) * 8
    });
  }
  
  // Middle ring
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    logoPoints.push({
      x: centerX + Math.cos(angle) * 5,
      y: centerY + Math.sin(angle) * 5
    });
  }
  
  // Inner ring
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    logoPoints.push({
      x: centerX + Math.cos(angle) * 2,
      y: centerY + Math.sin(angle) * 2
    });
  }
  
  // Center point
  logoPoints.push({ x: centerX, y: centerY });

  const particles = logoPoints.map((point, i) => ({
    id: i,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    endX: point.x,
    endY: point.y,
    delay: Math.random() * 0.8
  }));

  return (
    <AnimatePresence>
      {showReveal && (
        <motion.div
          className="logo-reveal-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="logo-reveal-container">
            {/* Floating Particles */}
            {phase === 'particles' && (
              <div className="particles-container">
                {particles.map((particle) => (
                  <motion.div
                    key={particle.id}
                    className="particle"
                    initial={{ 
                      x: `${particle.startX}vw`, 
                      y: `${particle.startY}vh`, 
                      scale: 0,
                      opacity: 0
                    }}
                    animate={{ 
                      scale: [0, 1, 0.8],
                      opacity: [0, 1, 1]
                    }}
                    transition={{ 
                      duration: 0.8, 
                      delay: particle.delay,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </div>
            )}

            {/* Logo Formation */}
            {phase === 'formation' && (
              <motion.div className="logo-formation">
                {particles.map((particle) => (
                  <motion.div
                    key={particle.id}
                    className="forming-particle"
                    initial={{ 
                      x: `${particle.startX}vw`, 
                      y: `${particle.startY}vh`,
                      scale: 0.8
                    }}
                    animate={{ 
                      x: `${particle.endX}vw`, 
                      y: `${particle.endY}vh`,
                      scale: 1
                    }}
                    transition={{ 
                      duration: 1.5, 
                      delay: particle.delay,
                      ease: "easeInOut"
                    }}
                  />
                ))}
                

              </motion.div>
            )}

            {/* Complete Phase */}
            {phase === 'complete' && (
              <motion.div
                className="logo-reveal-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >

                
                <motion.div
                  className="reveal-text"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <motion.h1
                    className="reveal-title"
                    initial={{ letterSpacing: "8px", opacity: 0 }}
                    animate={{ letterSpacing: "2px", opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    E-S-Genius
                  </motion.h1>
                  
                  <motion.p
                    className="reveal-subtitle"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    Global ESG Intelligence Platform
                  </motion.p>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LogoReveal;