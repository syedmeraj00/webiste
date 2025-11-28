import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: 'ESG Starter',
      description: 'Perfect for SMEs beginning their sustainability transformation',
      badge: 'BEST VALUE',
      icon: '🌱',
      features: [
        'Up to 100 employees coverage',
        'GRI Standards compliance',
        'Carbon footprint calculator',
        'Monthly ESG reports',
        'Email & chat support',
        'Basic risk assessment',
        'Sustainability dashboard',
        'Mobile app access'
      ],
      popular: false,
      color: '#10B981'
    },
    {
      name: 'ESG Professional',
      description: 'Comprehensive ESG management for growing enterprises',
      badge: 'MOST POPULAR',
      icon: '🏢',
      features: [
        'Up to 500 employees coverage',
        'GRI + SASB + TCFD compliance',
        'AI-powered ESG analytics',
        'Custom branded reports',
        'Priority phone support',
        'Advanced risk modeling',
        'Stakeholder portal',
        'API integrations',
        'Quarterly strategy sessions',
        'Benchmark comparisons'
      ],
      popular: true,
      color: '#4F46E5'
    },
    {
      name: 'ESG Enterprise',
      description: 'Enterprise-grade ESG intelligence for global organizations',
      badge: 'ENTERPRISE',
      icon: '🌍',
      features: [
        'Unlimited global coverage',
        'All 50+ ESG frameworks',
        'Advanced AI & ML insights',
        'White-label platform',
        'Dedicated success manager',
        'Custom integrations',
        'On-premise deployment',
        'Advanced security (SOC2)',
        'Multi-language support',
        'Custom training programs',
        'SLA guarantees',
        'Regulatory updates'
      ],
      popular: false,
      color: '#8B5CF6'
    }
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Choose Your
            <motion.span
              className="gradient-text"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ESG Plan
            </motion.span>
          </h2>
          <p className="section-subtitle">
            Select the perfect ESG intelligence solution for your organization's sustainability journey
          </p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 100, rotateX: -15 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotateX: 0,
                transition: {
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: "easeOut"
                }
              }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
                z: 50,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }
              }}
              viewport={{ once: true }}
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {plan.popular && (
                <motion.div
                  className="popular-badge"
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                >
                  Most Popular
                </motion.div>
              )}

              <div className="pricing-header">
                <motion.div 
                  className="plan-icon"
                  style={{ backgroundColor: plan.color }}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.2 + 0.2, type: "spring" }}
                >
                  {plan.icon}
                </motion.div>
                <h3 style={{ color: plan.color }}>{plan.name}</h3>
                <p>{plan.description}</p>
                <div className="plan-badge" style={{ backgroundColor: plan.color }}>
                  {plan.badge}
                </div>
              </div>



              <ul className="pricing-features">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      delay: index * 0.2 + featureIndex * 0.1 + 0.5 
                    }}
                    viewport={{ once: true }}
                  >
                    <span className="check" style={{ backgroundColor: plan.color }}>
                      ✓
                    </span>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className="pricing-btn"
                style={{ 
                  background: `linear-gradient(135deg, ${plan.color}, ${plan.color}dd)` 
                }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: `0 10px 30px ${plan.color}40`
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 + 0.6 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;