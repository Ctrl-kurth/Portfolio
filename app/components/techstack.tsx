import React from 'react';

const TechStack: React.FC = () => {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Tech Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {/* Example Tech Item */}
          <span className="bg-gray-200 text-gray-800 px-5 py-2 rounded-full text-sm font-medium">
            React
          </span>
          <span className="bg-gray-200 text-gray-800 px-5 py-2 rounded-full text-sm font-medium">
            Next.js
          </span>
          <span className="bg-gray-200 text-gray-800 px-5 py-2 rounded-full text-sm font-medium">
            Tailwind CSS
          </span>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
