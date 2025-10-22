'use client';
import React, { useState } from 'react';
import Navbar from './components/navbar';
import './globals.css';
import HeroSection from './components/hero-section';
import TechStack from './components/techstack';
import Projects from './components/projects';
import Footer from './components/Footer';
import About from './components/about';
import Contact from './components/contact';
import AnimateOnScroll from './components/AnimateOnScroll';

import Chatbot from './components/Chatbot';

const Home = () => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  const openContactModal = () => setShowContactModal(true);
  const closeContactModal = () => setShowContactModal(false);

  const openChatbot = () => setShowChatbot(true);
  const closeChatbot = () => setShowChatbot(false);

  return (
    <>
      <Navbar onContactClick={openContactModal} onChatbotClick={openChatbot} />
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
      <Contact showModal={showContactModal} closeModal={closeContactModal} />
      <Footer />
      <Chatbot isOpen={showChatbot} onClose={closeChatbot} />
    </>
  );
};

export default Home;