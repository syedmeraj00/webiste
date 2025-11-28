import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '', message: '', interest: 'general'
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Get In
            <motion.span
              className="gradient-text"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Touch
            </motion.span>
          </h2>
          <p className="section-subtitle">
            Ready to transform your ESG journey? Connect with our sustainability experts.
          </p>
        </motion.div>

        <div className="contact-wrapper">
          <div className="contact-grid">
            <motion.div
              className="contact-info-section"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="contact-header">
                <h3>🌍 Connect With Our ESG Experts</h3>
                <p>Schedule a consultation to discuss your sustainability transformation</p>
              </div>

              <div className="contact-methods">
                <motion.div className="contact-card" whileHover={{ scale: 1.02 }}>
                  <div className="contact-icon-wrapper">
                    <span className="contact-icon">📧</span>
                  </div>
                  <div className="contact-details">
                    <h4>Email Us</h4>
                    <p>hello@esgenius.com</p>
                    <span className="contact-note">Response within 24 hours</span>
                  </div>
                </motion.div>

                <motion.div className="contact-card" whileHover={{ scale: 1.02 }}>
                  <div className="contact-icon-wrapper">
                    <span className="contact-icon">📞</span>
                  </div>
                  <div className="contact-details">
                    <h4>Call Us</h4>
                    <p>+1 (555) 123-4567</p>
                    <span className="contact-note">Mon-Fri, 9 AM - 6 PM EST</span>
                  </div>
                </motion.div>

                <motion.div className="contact-card" whileHover={{ scale: 1.02 }}>
                  <div className="contact-icon-wrapper">
                    <span className="contact-icon">📍</span>
                  </div>
                  <div className="contact-details">
                    <h4>Visit Us</h4>
                    <p>New York, NY 10001</p>
                    <span className="contact-note">By appointment only</span>
                  </div>
                </motion.div>
              </div>

              <div className="quick-stats">
                <div className="stat-item">
                  <span className="stat-number">24h</span>
                  <span className="stat-label">Response Time</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Companies Served</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">98%</span>
                  <span className="stat-label">Client Satisfaction</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="contact-form-section"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="form-header">
                <h3>🚀 Start Your ESG Transformation</h3>
                <p>Tell us about your sustainability goals and we'll create a custom solution</p>
              </div>

              <form onSubmit={handleSubmit} className="professional-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Smith" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Company Name</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your Company" 
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567" 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Area of Interest</label>
                  <select 
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="gri">GRI Reporting</option>
                    <option value="sasb">SASB Framework</option>
                    <option value="tcfd">TCFD Climate Risk</option>
                    <option value="eu-taxonomy">EU Taxonomy</option>
                    <option value="carbon">Carbon Management</option>
                    <option value="consulting">ESG Consulting</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your ESG goals, current challenges, and how we can help transform your sustainability journey..."
                    rows="4" 
                    required
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary form-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  🚀 Schedule Free Consultation
                </motion.button>

                <p className="form-note">
                  By submitting this form, you agree to our privacy policy. We'll never share your information.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;