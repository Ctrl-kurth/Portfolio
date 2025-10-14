import React from 'react';
import Navbar from './components/navbar';
import './globals.css';
import HeroSection from './components/hero-section';
import TechStack from './components/techstack';
import Projects from './components/projects';
import Footer from './components/Footer';
import About from './components/about';
import Contact from './components/contact';
import AnimateOnScroll from './components/AnimateOnScroll';
import LightRays from './components/LightRays';

import Chatbot from './components/Chatbot';

const Home = () => {
  return (
    <>
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: -1 }}>
        <LightRays />
      </div>
      <Navbar />
      <AnimateOnScroll>
        <HeroSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <About />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <TechStack />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <Projects />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <Contact showModal={false} closeModal={() => {}} />
      </AnimateOnScroll>
      <Footer />
      <Chatbot />
    </>
  );
};

export default Home;