import React from 'react';
import AnimateOnScroll from './AnimateOnScroll';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    title: "TaskMate AI",
    description: "An intelligent task management system powered by AI that helps you organize, prioritize, and complete your tasks efficiently. Features smart task suggestions, automated scheduling, and AI-driven productivity insights to optimize your workflow and boost productivity.",
    techStack: ["Next.js", "AI Integration", "TypeScript", "Tailwind CSS"],
    liveLink: "https://task-mateai.vercel.app/",
    githubLink: "https://github.com/Ctrl-kurth",
    delay: 0
  },
  {
    title: "MicroView AI",
    description: "An advanced Raspberry Pi–based urine microscopy system integrated with large vision–language models (VLMs). It intelligently captures, analyzes, and classifies microscopic sediments in real time, generating comprehensive diagnostic reports with enhanced accuracy and efficiency.",
    techStack: ["Next.js", "AI Integration", "Tailwind CSS", "Node.js"],
    liveLink: "https://microview-ai.vercel.app/",
    githubLink: "https://github.com/Ctrl-kurth",
    delay: 0.2
  },
  {
    title: "Personal Portfolio",
    description: "A modern, responsive personal portfolio website designed to showcase technical skills and featured projects. Built with a contemporary tech stack to ensure fast performance, elegant dark-themed design, and a smooth, interactive user experience across all devices.",
    techStack: ["Next.js", "AI Integration", "TypeScript", "Tailwind CSS"],
    liveLink: "#",
    githubLink: "https://github.com/Ctrl-kurth",
    delay: 0.4
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      {/* Background elements for depth */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              A selection of projects that showcase my passion for building innovative and user-centric solutions.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <AnimateOnScroll key={index} delay={project.delay}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-[#1a2332]/80 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6 flex-grow leading-relaxed text-sm md:text-base">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 rounded-full border border-blue-500/20 transition-colors hover:bg-blue-500/20 hover:border-blue-500/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-800/50">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors group/link"
                    >
                      <FaExternalLinkAlt size={14} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors group/github"
                    >
                      <FaGithub size={16} className="transition-transform group-hover/github:scale-110" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
