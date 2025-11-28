import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Box } from '@react-three/drei';

const Feature3D = ({ color, position }) => (
  <Float speed={2} rotationIntensity={1} floatIntensity={2}>
    <Box position={position} args={[0.5, 0.5, 0.5]}>
      <meshStandardMaterial color={color} />
    </Box>
  </Float>
);

const FeatureCard = ({ feature, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1
      }
    }
  };

  const hoverVariants = {
    scale: 1.02,
    y: -5
  };

  return (
    <motion.div
      className="feature-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover={hoverVariants}
      viewport={{ once: true }}
    >
      <div className="feature-3d-container">
        <div style={{ width: '100%', height: '100px', background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}40)`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          {feature.icon}
        </div>
      </div>
      
      <motion.div className="feature-content">
        <div className="feature-header">
          <span className="feature-icon">{feature.icon}</span>
          <span className="feature-badge">{feature.badge}</span>
        </div>
        
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        
        <div className="feature-metrics">
          {feature.metrics.map((metric, i) => (
            <span key={i} className="metric">
              {metric}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Features = () => {
  const features = [
    {
      icon: '🌍',
      badge: 'GRI',
      title: 'GRI Standards Compliance',
      description: 'Complete Global Reporting Initiative compliance with automated data collection and materiality assessment.',
      color: '#10B981',
      metrics: ['400+ Indicators', 'Auto-Mapping', 'Real-time']
    },
    {
      icon: '🏢',
      badge: 'SASB',
      title: 'SASB Framework Integration',
      description: 'Industry-specific SASB metrics tracking with materiality-focused reporting for 77 industries.',
      color: '#4F46E5',
      metrics: ['77 Industries', 'Materiality Focus', 'Sector-specific']
    },
    {
      icon: '🌡️',
      badge: 'TCFD',
      title: 'TCFD Climate Reporting',
      description: 'Climate-related financial disclosures with scenario analysis and risk assessment.',
      color: '#EF4444',
      metrics: ['Climate Scenarios', 'Risk Modeling', 'Financial Impact']
    },
    {
      icon: '🇪🇺',
      badge: 'EU',
      title: 'EU Taxonomy & CSRD',
      description: 'European Union Taxonomy alignment and Corporate Sustainability Reporting Directive compliance.',
      color: '#F59E0B',
      metrics: ['6 Objectives', 'Double Materiality', 'EU Compliant']
    },
    {
      icon: '🤖',
      badge: 'AI',
      title: 'AI-Powered Analytics',
      description: 'Advanced machine learning for ESG data analysis, predictive modeling, and automated insights.',
      color: '#8B5CF6',
      metrics: ['ML Analytics', 'Predictive Insights', 'Auto-generation']
    },
    {
      icon: '🌐',
      badge: 'GLOBAL',
      title: 'Multi-Framework Reporting',
      description: 'Simultaneous compliance with 50+ international ESG frameworks and standards.',
      color: '#06B6D4',
      metrics: ['50+ Frameworks', 'One Platform', 'Global Standards']
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            International ESG Standards
            <motion.span
              className="gradient-text"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Compliance
            </motion.span>
          </h2>
          
          <motion.div
            className="standards-badges"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[
              { name: 'GRI', icon: '📊' },
              { name: 'SASB', icon: '🏢' },
              { name: 'TCFD', icon: '🌡️' },
              { name: 'EU Taxonomy', icon: '🇪🇺' },
              { name: 'CSRD', icon: '📋' },
              { name: 'CDP', icon: '🌿' },
              { name: 'UNGC', icon: '🤝' },
              { name: 'SDGs', icon: '🎯' }
            ].map((standard, i) => (
              <motion.span
                key={standard.name}
                className="standard-badge"
                whileHover={{ scale: 1.1, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {standard.icon} {standard.name}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;