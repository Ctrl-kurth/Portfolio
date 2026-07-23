import React from 'react';
import TextType from '../components/TextType';
import { FaGithub, FaLinkedin, FaFolderOpen, FaEnvelope } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-grid-pattern transition-colors duration-300 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-blue-600/10 via-indigo-500/10 to-transparent blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 dark:bg-white/5 border border-white/10 dark:border-white/10 text-xs font-medium text-[var(--text-secondary)] w-fit backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for opportunities & learning
            </div>

            {/* Primary Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-[var(--foreground)] leading-[1.1]">
              Hi, I'm <span className="hero-title-name">Kurth Angelo</span>
            </h1>

            {/* Typing Animation */}
            <div className="min-h-[2.5rem] flex items-center">
              <TextType
                text={[
                  "A Computer Engineering student",
                  "A web developer",
                  "An aspiring software engineer",
                  "A tech enthusiast and code learner",
                  "A student developer exploring web tech"
                ]}
                typingSpeed={75}
                pauseDuration={2000}
                showCursor={true}
                cursorCharacter="|"
                className="text-xl sm:text-2xl md:text-3xl text-blue-600 dark:text-blue-400 font-semibold tracking-tight"
              />
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed font-normal max-w-2xl">
              I am a Computer Engineering student in <span className="text-[var(--foreground)] font-semibold border-b border-blue-500/30">Pamantasan ng Lungsod ng Maynila</span>. Currently working on building my career in the tech industry. I'm eager to learn and grow in areas like programming, systems design, and emerging technologies, as I take steps toward becoming a professional in the field.
            </p>

            {/* Action Buttons & Socials */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--button-primary)] text-[var(--button-primary-text)] font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-black/10 dark:shadow-black/40"
              >
                <FaFolderOpen className="text-sm" />
                View Projects
              </a>
              <a
                href="https://github.com/Ctrl-kurth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 text-[var(--foreground)] font-medium text-sm transition-all duration-200 hover:bg-black/10 dark:hover:bg-white/10"
              >
                <FaGithub size={16} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/kurth-angelo-espiritu-9076a6376/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 text-[var(--foreground)] font-medium text-sm transition-all duration-200 hover:bg-black/10 dark:hover:bg-white/10"
              >
                <FaLinkedin size={16} />
                LinkedIn
              </a>
            </div>

          </div>

          {/* Right Column: Vercel Interactive Visual Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-2xl backdrop-blur-xl relative group overflow-hidden transition-all duration-500 hover:border-blue-500/30">
              
              {/* Subtle Ambient Card Gradient */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />
              
              {/* Card Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)]">developer.config.ts</span>
              </div>

              {/* Code Snippet Display */}
              <div className="font-mono text-xs sm:text-sm space-y-3 text-[var(--text-secondary)]">
                <div>
                  <span className="text-purple-600 dark:text-purple-400 font-semibold">const</span> <span className="text-blue-600 dark:text-blue-400 font-semibold">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500 dark:text-gray-400">name:</span> <span className="text-emerald-600 dark:text-emerald-400">"Kurth Angelo Espiritu"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500 dark:text-gray-400">education:</span> <span className="text-emerald-600 dark:text-emerald-400">"PLM Computer Engineering"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500 dark:text-gray-400">focus:</span> [<span className="text-amber-600 dark:text-amber-400">"Full Stack Web"</span>, <span className="text-amber-600 dark:text-amber-400">"Systems"</span>, <span className="text-amber-600 dark:text-amber-400">"AI"</span>],
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500 dark:text-gray-400">status:</span> <span className="text-emerald-600 dark:text-emerald-400">"Building & Learning"</span>
                </div>
                <div>&#125;;</div>
              </div>

              {/* Card Bottom Indicator */}
              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  Next.js 15 App Router
                </span>
                <span>Ready</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;

