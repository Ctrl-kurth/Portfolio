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
  { name: 'Next.js', icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-600" /> },
  { name: 'Express.js', icon: <SiExpress className="text-gray-600 dark:text-gray-300" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
  { name: 'GitHub', icon: <FaGithub className="text-gray-800 dark:text-white" /> },
];

const TechStack: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto">
  <h2 className="text-5xl font-bold text-center text-black dark:text-white mt-12 mb-12">
          Tech Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-10">
          {techItems.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center hover:scale-110 transition-transform duration-300"
            >
              <div className="text-6xl">{tech.icon}</div>
              <span className="text-sm text-gray-400 mt-2">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
