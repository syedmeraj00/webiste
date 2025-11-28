import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            🌿 About
            <motion.span
              className="gradient-text"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              E-S-Genius
            </motion.span>
          </h2>
          <p className="section-subtitle">
            Empowering Organizations to Build a Responsible, Sustainable Future
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>🌍 Our Vision</h3>
            <p>To become the world's most trusted ESG intelligence partner and enable businesses to operate with purpose, responsibility, and positive environmental and social impact.</p>
          </motion.div>

          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>🎯 Our Mission</h3>
            <p>To simplify ESG compliance and make sustainability measurable, actionable, and achievable for every organization—through technology, automation, and real-time insights.</p>
          </motion.div>
        </div>

        <motion.div
          className="what-we-do"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>💡 What We Do</h3>
          <div className="features-list">
            {[
              'Track ESG metrics across departments and facilities',
              'Generate audit-ready sustainability reports',
              'Comply with global ESG & CSR standards',
              'Reduce human errors with IoT-based data capture',
              'Forecast ESG risks using AI-driven analytics',
              'Improve brand credibility with transparent disclosures'
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="feature-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                ✔ {feature}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="why-choose"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>🧩 Why E-S-Genius?</h3>
          <div className="benefits-grid">
            {[
              { icon: '🔹', title: 'End-to-End ESG Management', desc: 'From data collection to reporting' },
              { icon: '🔹', title: 'AI & IoT-Powered Accuracy', desc: 'Reduces manual dependency' },
              { icon: '🔹', title: 'Customizable for Every Industry', desc: 'Manufacturing, IT, Energy & more' },
              { icon: '🔹', title: 'Global Framework Alignment', desc: 'GRI, SASB, TCFD, SDGs & more' }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="benefit-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="benefit-icon">{benefit.icon}</span>
                <h4>{benefit.title}</h4>
                <p>{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="impact-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>🌱 Impact We Aim to Create</h3>
          <p>At E-S-Genius, we believe sustainability is not just a compliance requirement—it is a competitive advantage.</p>
          <div className="impact-grid">
            {[
              { icon: '🌏', title: 'Environmental Impact', desc: 'Reduce carbon emissions & environmental footprint' },
              { icon: '🤝', title: 'Social Responsibility', desc: 'Strengthen workforce welfare & community impact' },
              { icon: '💼', title: 'Governance Excellence', desc: 'Improve transparency & investor trust' },
              { icon: '📈', title: 'Business Growth', desc: 'Build future-ready, sustainable business models' }
            ].map((impact, index) => (
              <motion.div
                key={index}
                className="impact-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="impact-icon">{impact.icon}</span>
                <h4>{impact.title}</h4>
                <p>{impact.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="technology-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <h3>🛠 Our Technology Stack</h3>
          <div className="tech-grid">
            {[
              { tech: 'AI & Data Analytics', purpose: 'ESG performance scoring, risk prediction, data intelligence', icon: '🤖' },
              { tech: 'IoT Sensors Integration', purpose: 'Real-time energy, emissions, water & waste tracking', icon: '📡' },
              { tech: 'Blockchain Verification', purpose: 'Immutable ESG & Carbon reporting verification', icon: '🔗' },
              { tech: 'Cloud Security', purpose: 'Enterprise-grade data protection & compliance', icon: '☁️' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="tech-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <span className="tech-icon">{item.icon}</span>
                <div className="tech-content">
                  <h4>{item.tech}</h4>
                  <p>{item.purpose}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="who-we-serve"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
        >
          <h3>🧑‍🤝‍🧑 Who We Serve</h3>
          <div className="serve-badges">
            {[
              '✨ Corporations & Enterprises',
              '✨ ESG & Sustainability Consultants', 
              '✨ Manufacturing & Industrial Units',
              '✨ Government & Smart City Projects',
              '✨ MSMEs adopting sustainability',
              '✨ Investors evaluating ESG parameters'
            ].map((client, index) => (
              <motion.span
                key={index}
                className="serve-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {client}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="leadership-quote"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          viewport={{ once: true }}
        >
          <blockquote>
            "We started E-S-Genius with a simple belief: sustainability should be measurable, transparent, and accessible for every business. Our goal is to empower organizations to create real impact—backed by data, innovation, and integrity."
          </blockquote>
          <cite>— Leadership Team, E-S-Genius</cite>
        </motion.div>
      </div>
    </section>
  );
};

export default About;