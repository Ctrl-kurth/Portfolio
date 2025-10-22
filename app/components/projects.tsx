import React from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll>
          <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-12">
            Featured Projects
          </h2>
        </AnimateOnScroll>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimateOnScroll>
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">MicroView AI</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">An advanced Raspberry Pi–based urine microscopy system integrated with large vision–language models (VLMs). It intelligently captures, analyzes, and classifies microscopic sediments in real time, generating comprehensive diagnostic reports with enhanced accuracy and efficiency. Designed for accessibility and scalability, it empowers laboratories and clinics with cost-effective, AI-driven diagnostic automation</p>
              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">Tech Stack:</p>
                <p className="text-gray-600 dark:text-gray-300">Next.js, Gemini 2.5 Pro API, Tailwind CSS, Node.js</p>
              </div>
              <div className="flex justify-between items-center">
                <a href="https://microview-ai.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Live Demo →</a>
                <a href="https://github.com/Ctrl-kurth" className="text-gray-500 hover:underline">GitHub</a>
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3">Personal Portfolio</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">A modern, responsive personal portfolio website designed to showcase technical skills and featured projects. Built with a contemporary tech stack to ensure fast performance, elegant dark-themed design, and a smooth, interactive user experience across all devices. It also features an integrated AI-powered chatbot assistant for real-time interaction and enhanced user engagement.</p>
              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold">Tech Stack:</p>
                <p className="text-gray-600 dark:text-gray-300">Next.js, Gemini 2.5 Pro API,TypeScript, Tailwind CSS</p>
              </div>
              <div className="flex justify-between items-center">
                <a href="#" className="text-blue-600 hover:underline">Live Demo →</a>
                <a href="https://github.com/Ctrl-kurth" className="text-gray-500 hover:underline">GitHub</a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Projects;
