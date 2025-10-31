'use client'
import React, { useState } from 'react';
import Image from 'next/image';

interface NavbarProps {
  onContactClick: () => void;
  onChatbotClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick, onChatbotClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const handleContactClick = () => {
    onContactClick();
    setIsOpen(false);
  };

  const handleChatbotClick = () => {
    onChatbotClick();
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 font-sans">
      {/* Desktop Navbar */}
      <div className="max-w-fit mx-auto px-2 py-1 flex items-center justify-between bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-full border border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center">
          <Image 
            src="/logo-new.png" 
            alt="Logo" 
            width={32} 
            height={32} 
            className="rounded-full object-cover mr-2"
          />
        </div>
        <div className="hidden md:flex items-center">
          <ul className="flex gap-2 items-center text-[#e0e0e0] font-medium">
            <li>
              <a href="#" className="hover:bg-white/10 rounded-full px-3 py-1.5 transition-colors duration-300 block">Home</a>
            </li>
            <li>
              <a href="#about" className="hover:bg-white/10 rounded-full px-3 py-1.5 transition-colors duration-300 block">About</a>
            </li>
            <li onClick={onContactClick}>
              <span className="hover:bg-white/10 rounded-full px-3 py-1.5 transition-colors duration-300 block cursor-pointer">Contact</span>
            </li>
            <li>
              <a href="#projects" className="hover:bg-white/10 rounded-full px-3 py-1.5 transition-colors duration-300 block">Project</a>
            </li>
            <li>
              <button 
                onClick={onChatbotClick}
                className="bg-white text-black font-medium py-1.5 px-4 rounded-full transition-transform duration-300 ease-in-out transform hover:scale-105 shadow-[0_1px_4px_rgba(0,0,0,0.2)] ml-2 flex items-center gap-2"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Chat with Me
              </button>
            </li>
          </ul>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-1.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navbar */}
      {isOpen && (
        <div className="md:hidden mt-2 mx-4 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-2xl border border-white/10 shadow-lg">
          <ul className="flex flex-col gap-1 p-2 text-[#e0e0e0] font-medium">
            <li><a href="#" onClick={handleNavClick} className="hover:bg-white/10 rounded-lg p-2 transition-colors duration-300 block">Home</a></li>
            <li><a href="#about" onClick={handleNavClick} className="hover:bg-white/10 rounded-lg p-2 transition-colors duration-300 block">About</a></li>
            <li onClick={handleContactClick}><span className="hover:bg-white/10 rounded-lg p-2 transition-colors duration-300 block cursor-pointer">Contact</span></li>
            <li><a href="#projects" onClick={handleNavClick} className="hover:bg-white/10 rounded-lg p-2 transition-colors duration-300 block">Project</a></li>
            <li className="mt-2">
              <button 
                onClick={handleChatbotClick}
                className="bg-white text-black font-medium w-full py-2 px-4 rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.2)] flex items-center justify-center gap-2"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Chat with me
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;