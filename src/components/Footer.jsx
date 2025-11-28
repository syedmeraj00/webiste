import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ y: 50 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-brand">
            <motion.h3
              className="logo"
              whileHover={{ scale: 1.05 }}
            >
              E-S-Genius
            </motion.h3>
            <p>Global ESG Intelligence Platform for enterprises worldwide.</p>
            <div className="footer-contact">
              <p>📧 hello@esgenius.com</p>
              <p>📞 +1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>🌍 ESG Solutions</h4>
              <ul>
                <li><a href="#gri">GRI Reporting</a></li>
                <li><a href="#sasb">SASB Analytics</a></li>
                <li><a href="#tcfd">TCFD Climate Risk</a></li>
                <li><a href="#eu-taxonomy">EU Taxonomy</a></li>
                <li><a href="#carbon">Carbon Management</a></li>
                <li><a href="#api">Developer API</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>🏢 Industries</h4>
              <ul>
                <li><a href="#manufacturing">Manufacturing</a></li>
                <li><a href="#financial">Financial Services</a></li>
                <li><a href="#technology">Technology</a></li>
                <li><a href="#energy">Energy & Utilities</a></li>
                <li><a href="#healthcare">Healthcare</a></li>
                <li><a href="#retail">Retail & Consumer</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>📚 Resources</h4>
              <ul>
                <li><a href="#knowledge">Knowledge Base</a></li>
                <li><a href="#webinars">ESG Webinars</a></li>
                <li><a href="#whitepapers">White Papers</a></li>
                <li><a href="#case-studies">Case Studies</a></li>
                <li><a href="#blog">ESG Insights Blog</a></li>
                <li><a href="#templates">Report Templates</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>🤝 Support</h4>
              <ul>
                <li><a href="#help">24/7 Help Center</a></li>
                <li><a href="#contact">Contact Experts</a></li>
                <li><a href="#training">ESG Training</a></li>
                <li><a href="#consulting">ESG Consulting</a></li>
                <li><a href="#community">User Community</a></li>
                <li><a href="#status">System Status</a></li>
              </ul>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p>&copy; 2024 E-S-Genius Tech Solutions. All rights reserved.</p>
          <div className="social-links">
            {['LinkedIn', 'Twitter', 'GitHub'].map((social, index) => (
              <motion.a
                key={social}
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;