import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo only */}
        <div>
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="h-10 w-10 rounded-full object-cover" 
          />
        </div>
        <ul className="flex gap-6">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
