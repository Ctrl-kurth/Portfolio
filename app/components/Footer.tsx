import React from 'react';

const Footer: React.FC = () => {
  return (
  <footer className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="https://github.com/Ctrl-kurth" className="hover:text-gray-400 transition">GitHub</a>
          <a href="https://www.linkedin.com/in/kurth-angelo-espiritu-9076a6376/#" className="hover:text-gray-400 transition">LinkedIn</a>
          <a href="#" className="hover:text-gray-400 transition">Portfolio</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
