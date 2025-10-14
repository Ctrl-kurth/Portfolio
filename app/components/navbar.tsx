"use client"
import React, { useState } from 'react';
import Contact from './contact';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const handleContactClick = () => {
    setShowContactModal(true);
  };

  const closeContactModal = () => {
    setShowContactModal(false);
  };

  return (
  <nav className="text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo only */}
        <div>
          <img 
            src="/logo-new.png" 
            alt="Logo" 
            className="h-10 w-10 rounded-full object-cover" 
          />
        </div>
        <div className="hidden md:flex">
         <ul className="flex gap-6">
            <li className="relative group cursor-pointer">
                <span className="hover:text-white">Home</span>
                 <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <a href="#about" className="hover:text-white">About</a>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer" onClick={handleContactClick}>
              <span className="hover:text-white">Contact</span>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <span className="hover:text-white">Project</span>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>

        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4">
          <ul className="flex flex-col gap-4">
            <li className="hover:text-gray-300 cursor-pointer">Home</li>
            <li className="hover:text-gray-300 cursor-pointer"><a href="#about">About</a></li>
            <li className="hover:text-gray-300 cursor-pointer" onClick={handleContactClick}>Contact</li>
            <li className="hover:text-gray-300 cursor-pointer">Project</li>
          </ul>
        </div>
      )}
      <Contact showModal={showContactModal} closeModal={closeContactModal} />
    </nav>
  );
};

export default Navbar;
