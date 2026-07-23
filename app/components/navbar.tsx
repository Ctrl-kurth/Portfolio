'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onContactClick: () => void;
  onChatbotClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick, onChatbotClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 90; // Offset for the fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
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
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 font-sans pointer-events-none">
      {/* Desktop & Compact Floating Navbar */}
      <div className="pointer-events-auto max-w-fit mx-auto px-3 py-1.5 flex items-center justify-between bg-[var(--navbar-bg)] backdrop-blur-xl rounded-full border border-[var(--border)] shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300">
        
        {/* Logo Button (Merges Light/Dark Mode Toggle) */}
        <button
          onClick={toggleTheme}
          className="group rounded-full bg-black border border-zinc-800 dark:border-white/15 p-1 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-blue-500/50 cursor-pointer active:scale-95 shadow-md"
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <Image 
            src="/logo-new.png" 
            alt="Logo" 
            width={26} 
            height={26} 
            className="rounded-full object-cover transition-transform duration-500 group-hover:rotate-12"
          />
        </button>

        <div className="hidden md:flex items-center ml-2">
          <ul className="flex gap-1 items-center text-[var(--foreground)] text-xs md:text-sm font-medium tracking-tight">
            <li>
              <a 
                href="#home" 
                onClick={(e) => handleScroll(e, 'home')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 dark:hover:bg-white/10 rounded-full px-3 py-1.5 transition-all duration-200 block"
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                onClick={(e) => handleScroll(e, 'about')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 dark:hover:bg-white/10 rounded-full px-3 py-1.5 transition-all duration-200 block"
              >
                About
              </a>
            </li>
            <li onClick={onContactClick}>
              <span className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 dark:hover:bg-white/10 rounded-full px-3 py-1.5 transition-all duration-200 block cursor-pointer">
                Contact
              </span>
            </li>
            <li>
              <a 
                href="#projects" 
                onClick={(e) => handleScroll(e, 'projects')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 dark:hover:bg-white/10 rounded-full px-3 py-1.5 transition-all duration-200 block"
              >
                Project
              </a>
            </li>
            <li>
              <button 
                onClick={onChatbotClick}
                className="bg-[var(--button-primary)] text-[var(--button-primary-text)] font-semibold text-xs py-1.5 px-3.5 rounded-full transition-all duration-200 ease-out transform hover:scale-[1.03] active:scale-[0.97] shadow-sm ml-2 flex items-center gap-2 cursor-pointer border border-transparent hover:border-white/20"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Chat with Me
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden ml-2 flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-[var(--foreground)] p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="pointer-events-auto md:hidden max-w-sm mx-auto mt-2 bg-[var(--card-bg)] backdrop-blur-2xl rounded-2xl border border-[var(--border)] shadow-2xl transition-all duration-300 p-2 overflow-hidden">
          <ul className="flex flex-col gap-1 text-[var(--foreground)] text-sm font-medium">
            <li>
              <a 
                href="#home" 
                onClick={(e) => handleScroll(e, 'home')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 rounded-xl p-2.5 transition-colors block"
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                onClick={(e) => handleScroll(e, 'about')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 rounded-xl p-2.5 transition-colors block"
              >
                About
              </a>
            </li>
            <li onClick={handleContactClick}>
              <span className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 rounded-xl p-2.5 transition-colors block cursor-pointer">
                Contact
              </span>
            </li>
            <li>
              <a 
                href="#projects" 
                onClick={(e) => handleScroll(e, 'projects')} 
                className="text-[var(--text-secondary)] hover:text-[var(--foreground)] hover:bg-white/5 rounded-xl p-2.5 transition-colors block"
              >
                Project
              </a>
            </li>
            <li className="mt-1 pb-1 border-t border-[var(--border)] pt-2.5 flex items-center justify-between px-2.5">
              <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold">Theme</span>
              <button
                onClick={toggleTheme}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-[var(--foreground)] hover:bg-white/20 transition-colors"
              >
                Switch to {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </li>
            <li className="mt-1">
              <button 
                onClick={handleChatbotClick}
                className="bg-[var(--button-primary)] text-[var(--button-primary-text)] font-semibold text-xs w-full py-2.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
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
