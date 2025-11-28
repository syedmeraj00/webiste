import React from 'react';
import { motion } from 'framer-motion';

const CountUp = ({ end, duration = 2 }) => {
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    let startTime;
    let animationFrame;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);
      
      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return <span>{count}</span>;
};

const Stats = () => {
  const stats = [
    { number: 50, suffix: '+', label: 'ESG Frameworks', icon: '📊', color: '#4F46E5', description: 'Global standards supported' },
    { number: 195, suffix: '', label: 'Countries Supported', icon: '🌍', color: '#10B981', description: 'Worldwide coverage' },
    { number: 99, suffix: '.9%', label: 'Uptime Guarantee', icon: '⚡', color: '#06B6D4', description: 'Enterprise reliability' },
    { number: 24, suffix: '/7', label: 'AI Monitoring', icon: '🤖', color: '#8B5CF6', description: 'Continuous intelligence' },
    { number: 500, suffix: '+', label: 'Enterprise Clients', icon: '🏢', color: '#F59E0B', description: 'Trusted by leaders' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: '⭐', color: '#10B981', description: 'Proven excellence' }
  ];

  return (
    <section className="stats">
      <div className="container">
        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { type: "spring", stiffness: 300 }
              }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="stat-icon"
                style={{ color: stat.color }}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
              >
                {stat.icon}
              </motion.div>
              
              <motion.div 
                className="stat-number"
                style={{ color: stat.color }}
              >
                <CountUp end={stat.number} />
                {stat.suffix}
              </motion.div>
              
              <div className="stat-label">{stat.label}</div>
              <div className="stat-description">{stat.description}</div>
              
              <motion.div 
                className="stat-progress"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                style={{ backgroundColor: stat.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;