import React from 'react';

const Projects: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
  <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-12">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Example Project Card */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Project One</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Short description of the project goes here.</p>
            <a href="#" className="text-blue-600 hover:underline">View Details →</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
