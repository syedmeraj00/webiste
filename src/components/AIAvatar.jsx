import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AIAvatar = ({ isTyping, mood = 'neutral' }) => {
  const [blinkState, setBlinkState] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinkState(true);
      setTimeout(() => setBlinkState(false), 150);
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  const getMoodColor = () => {
    switch (mood) {
      case 'happy': return '#10B981';
      case 'thinking': return '#F59E0B';
      case 'excited': return '#8B5CF6';
      default: return '#4FC3F7';
    }
  };

  return (
    <div className="ai-avatar">
      <motion.div 
        className="avatar-container"
        animate={{
          scale: isTyping ? [1, 1.05, 1] : 1,
          rotate: isTyping ? [0, 2, -2, 0] : 0
        }}
        transition={{ duration: 0.8, repeat: isTyping ? Infinity : 0 }}
      >
        <div className="avatar-face" style={{ borderColor: getMoodColor() }}>
          <div className="avatar-eyes">
            <div className={`eye left ${blinkState ? 'blink' : ''}`}>
              <div className="pupil"></div>
            </div>
            <div className={`eye right ${blinkState ? 'blink' : ''}`}>
              <div className="pupil"></div>
            </div>
          </div>
          
          <div className="avatar-mouth">
            <motion.div 
              className="mouth"
              animate={{
                scaleY: isTyping ? [1, 0.3, 1] : 1,
                width: mood === 'happy' ? '20px' : '12px'
              }}
              transition={{ duration: 0.3, repeat: isTyping ? Infinity : 0 }}
            />
          </div>
        </div>

        <motion.div 
          className="avatar-glow"
          animate={{
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ backgroundColor: getMoodColor() }}
        />

        {isTyping && (
          <motion.div 
            className="thinking-particles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="particle"
                animate={{
                  y: [-10, -25, -10],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AIAvatar;