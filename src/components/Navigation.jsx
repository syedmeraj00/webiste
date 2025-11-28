import React from 'react';
import { motion } from 'framer-motion';

const Navigation = () => {
  return (
    <motion.nav
      className="navigation"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="nav-container">
        <motion.div
          className="logo-container"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img 
            src="/logo1.png" 
            alt="E-S-Genius Logo" 
            className="logo-image"
          />
          <div className="logo-text">
            <span className="logo-name">E-S-Genius</span>
            <span className="logo-tagline">Global ESG Intelligence Platform</span>
          </div>
        </motion.div>
        
        <ul className="nav-links">
          {[
            { name: 'Features', href: '#features' },
            { name: 'Standards', href: '#features' },
            { name: 'Pricing', href: '#pricing' },
            { name: 'Contact', href: '#contact' }
          ].map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <motion.a
                href={item.href}
                className="nav-link"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {item.name}
              </motion.a>
            </motion.li>
          ))}
        </ul>
        
        <motion.button
          className="btn-primary"
          whileHover={{ scale: 1.05, rotateX: 5 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navigation;