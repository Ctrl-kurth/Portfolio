import React from 'react';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaPython, FaReact, FaGitAlt, FaGithub, FaNodeJs } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiExpress } from 'react-icons/si';

const techItems = [
  { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
  { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
  { name: 'Python', icon: <FaPython className="text-blue-400" /> },
  { name: 'React', icon: <FaReact className="text-cyan-400" /> },
  { name: 'Next.js', icon: <SiNextdotjs className="text-foreground" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-600" /> },
  { name: 'Express.js', icon: <SiExpress className="text-foreground" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
  { name: 'GitHub', icon: <FaGithub className="text-foreground" /> },
];

const TechStack: React.FC = () => {
  return (
    <section className="py-24 relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
            Tech Stack
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6">
          {techItems.map((tech, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center justify-center p-5 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-xl overflow-hidden cursor-default"
            >
              {/* Card Hover Glow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="text-4xl sm:text-5xl transition-transform duration-300 group-hover:scale-110 relative z-10">
                {tech.icon}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] group-hover:text-[var(--foreground)] mt-3 transition-colors tracking-tight relative z-10 text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStack;

