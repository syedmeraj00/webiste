import React from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Navigation from './components/Navigation';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBoat from './components/ChatBoat';
import InteractiveParticles from './components/InteractiveParticles';
import ImageGallery from './components/ImageGallery';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Background Effects */}
      <div className="background-effects">
        <div className="animated-bg"></div>
        <InteractiveParticles />
      </div>

      {/* Main Content */}
      <Navigation />
      <Hero />
      <About />
      <Features />
      <ImageGallery />
      <Stats />
      <Pricing />
      <Contact />
      <Footer />
      <ChatBoat />
    </div>
  );
}

export default App;