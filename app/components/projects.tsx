import React, { useState } from 'react';
import Image from 'next/image';
import AnimateOnScroll from './AnimateOnScroll';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    title: "TaskMate AI",
    duration: "November 2025 – November 2025",
    description: "An intelligent task management system powered by AI that helps you organize, prioritize, and complete your tasks efficiently. Features smart task suggestions, automated scheduling, and AI-driven productivity insights to optimize your workflow and boost productivity.",
    techStack: ["Next.js", "AI Integration", "TypeScript", "Tailwind CSS"],
    liveLink: "https://task-mateai.vercel.app/",
    githubLink: "https://github.com/Ctrl-kurth",
    desktopImage: "/projects/taskmate_desktop.png",
    mobileImage: "/projects/taskmate_mobile.png",
    delay: 0
  },
  {
    title: "MicroView AI",
    duration: "September 2025 – April 2025",
    description: "An advanced Raspberry Pi–based urine microscopy system integrated with large vision–language models (VLMs). It intelligently captures, analyzes, and classifies microscopic sediments in real time, generating comprehensive diagnostic reports with enhanced accuracy and efficiency.",
    techStack: ["Next.js", "AI Integration", "Tailwind CSS", "Node.js"],
    liveLink: "https://microview-ai.vercel.app/",
    githubLink: "https://github.com/Ctrl-kurth",
    desktopImage: "/projects/microview_desktop.png",
    mobileImage: "/projects/microview_mobile.png",
    delay: 0.2
  },
  {
    title: "CMPH Pickleball",
    duration: "April 2026 – Present",
    description: "A comprehensive pickleball coaching & booking platform for Coach Marvin. Features real-time instructor session scheduling, tier-based group/solo bookings, video technique highlight showcases, and email-based player registration status tracking.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveLink: "https://cma-pickleball.vercel.app",
    githubLink: "https://github.com/Ctrl-kurth",
    desktopImage: "/projects/cmph_desktop.png",
    mobileImage: "/projects/cmph_mobile.png",
    delay: 0.4
  },
  {
    title: "Personal Portfolio",
    duration: "May 2025 - Present",
    description: "A modern, responsive personal portfolio website designed to showcase technical skills and featured projects. Built with a contemporary tech stack to ensure fast performance, elegant dark-themed design, and a smooth, interactive user experience across all devices.",
    techStack: ["Next.js", "AI Integration", "TypeScript", "Tailwind CSS"],
    liveLink: "#",
    githubLink: "https://github.com/Ctrl-kurth",
    desktopImage: "/projects/portfolio_desktop.png",
    mobileImage: "/projects/portfolio_mobile.png",
    delay: 0.6
  }
];

interface ProjectDevicePreviewProps {
  title: string;
  desktopImage: string;
  mobileImage: string;
}

const ProjectDevicePreview: React.FC<ProjectDevicePreviewProps> = ({ title, desktopImage, mobileImage }) => {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="relative w-full aspect-[16/10] mb-6 rounded-2xl bg-black/60 dark:bg-white/[0.02] border border-white/10 overflow-hidden flex flex-col p-3 sm:p-4 group-hover:border-blue-500/30 transition-all">
      
      {/* Window Controls & Viewport Switcher Header */}
      <div className="flex items-center justify-between mb-3 px-1 z-10 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 inline-block" />
          <span className="ml-2 text-[10px] font-mono text-zinc-400 truncate opacity-80 hidden sm:inline-block">
            {title.toLowerCase().replace(/\s+/g, '')}.app
          </span>
        </div>

        {/* Viewport Switcher Buttons */}
        <div className="flex items-center gap-1 bg-black/80 dark:bg-white/5 border border-white/10 p-0.5 rounded-full shadow-inner">
          <button
            onClick={() => setActiveDevice('desktop')}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-all duration-200 flex items-center gap-1 cursor-pointer ${
              activeDevice === 'desktop'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
            title="View Laptop/Desktop View"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth="2"/>
              <line x1="8" y1="21" x2="16" y2="21" strokeWidth="2"/>
            </svg>
            Laptop
          </button>
          <button
            onClick={() => setActiveDevice('mobile')}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-all duration-200 flex items-center gap-1 cursor-pointer ${
              activeDevice === 'mobile'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
            title="View Mobile View"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="5" y="2" width="14" height="20" rx="3" strokeWidth="2"/>
              <line x1="12" y1="18" x2="12" y2="18" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            Mobile
          </button>
        </div>
      </div>

      {/* Screen Frame Display Area */}
      <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden">
        {activeDevice === 'desktop' ? (
          /* Desktop Screen - Full Width & Spacious */
          <div className="relative w-full h-full rounded-lg bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden flex flex-col transition-all duration-300">
            <div className="relative flex-1 overflow-hidden bg-black">
              <Image
                src={desktopImage}
                alt={`${title} Laptop View`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : (
          /* Mobile Screen - Centered iPhone Frame */
          <div className="relative h-full aspect-[9/18] bg-black border-2 border-zinc-700/90 rounded-[20px] shadow-2xl overflow-hidden flex flex-col transition-all duration-300">
            <div className="h-3 bg-zinc-950 flex justify-center items-center flex-shrink-0">
              <div className="w-7 h-1 bg-zinc-800 rounded-full" />
            </div>
            <div className="relative flex-1 overflow-hidden bg-black">
              <Image
                src={mobileImage}
                alt={`${title} Mobile View`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative transition-colors duration-300">
      {/* Background Depth Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)] mb-4">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mb-4" />
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              A selection of projects that showcase my passion for building innovative and user-centric solutions.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project, index) => (
            <AnimateOnScroll key={index} delay={project.delay}>
              <div className="group relative h-full flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] backdrop-blur-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden">
                
                {/* Subtle Hover Gradient Glow */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col h-full">
                  
                  {/* Interactive Laptop / Mobile Viewport Device Showcase */}
                  <ProjectDevicePreview
                    title={project.title}
                    desktopImage={project.desktopImage}
                    mobileImage={project.mobileImage}
                  />

                  {/* Card Header & Title */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-1.5">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    {project.duration && (
                      <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] opacity-80 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {project.duration}
                      </p>
                    )}
                  </div>

                  {/* Project Description */}
                  <p className="text-[var(--text-secondary)] mb-6 flex-grow leading-relaxed text-sm sm:text-base font-normal">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-semibold tracking-tight text-[var(--text-secondary)] bg-white/5 dark:bg-white/[0.04] border border-white/10 rounded-full group-hover:border-white/20 group-hover:text-[var(--foreground)] transition-all duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links Footer */}
                  <div className="flex items-center gap-4 mt-auto pt-5 border-t border-[var(--border)]">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--foreground)] hover:text-blue-400 transition-colors group/link px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20"
                    >
                      <FaExternalLinkAlt size={12} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--foreground)] transition-colors group/github px-3 py-1.5"
                    >
                      <FaGithub size={15} className="transition-transform group-hover/github:scale-110" />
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




