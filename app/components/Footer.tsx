import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--foreground)] py-12 border-t border-[var(--border)] transition-colors duration-300 relative z-10 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-normal">
          &copy; {new Date().getFullYear()} Kurth Espiritu. All rights reserved.
        </p>
        <div className="flex space-x-6 items-center text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
          <a 
            href="https://github.com/Ctrl-kurth" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[var(--foreground)] transition-colors inline-flex items-center gap-1.5"
          >
            <FaGithub size={15} />
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/kurth-angelo-espiritu-9076a6376/#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[var(--foreground)] transition-colors inline-flex items-center gap-1.5"
          >
            <FaLinkedin size={15} />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

