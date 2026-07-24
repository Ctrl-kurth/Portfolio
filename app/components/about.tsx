import React from "react";
import Image from "next/image";
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="py-24 relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
            About Me
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Card Container */}
        <div className="rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden transition-all duration-300">

          {/* Subtle Glow Backdrop */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14 relative z-10">

            {/* Profile Avatar Column */}
            <div className="flex-shrink-0">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-30 group-hover:opacity-75 blur-md transition duration-500" />
                <div className="relative rounded-3xl border-2 border-white/20 dark:border-white/10 pt-1.5 px-1.5 pb-0 bg-black/60 shadow-2xl overflow-hidden flex items-end justify-center">
                  <Image
                    src="/me1.png"
                    alt="Profile Picture"
                    width={240}
                    height={320}
                    className="rounded-t-2xl rounded-b-none object-cover w-48 h-64 sm:w-56 sm:h-72"
                  />
                </div>
              </div>
            </div>

            {/* Content & Details Column */}
            <div className="flex-1 text-left">
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 font-normal" style={{ textAlign: 'justify' }}>
                Driven by an engineer's approach to problem-solving, my work in the Computer Engineering program at Pamantasan ng Lungsod ng Maynila is centered on creating practical and impactful software. I leverage academic projects to build a strong technical foundation, consistently focusing on designing efficient and scalable solutions. My objective is to bring this systems-level perspective and commitment to quality to a forward-thinking development team.
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--border)]">

                {/* Contact Details Card */}
                <div className="rounded-2xl border border-[var(--border)] bg-black/30 dark:bg-white/[0.02] p-5 hover:border-blue-500/30 transition-all duration-200">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--foreground)] mb-3 flex items-center gap-2">
                    <FaEnvelope className="text-blue-500 text-xs" />
                    Contact Details
                  </h3>
                  <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                    <p className="flex items-center gap-2">
                      Email: <a href="mailto:kurtangeloespiritu022@gmail.com" className="text-[var(--foreground)] hover:text-blue-500 dark:hover:text-blue-400 transition-colors font-medium">kurtangeloespiritu022@gmail.com</a>
                    </p>
                    <p className="flex items-center gap-2">
                      Phone: <span className="text-[var(--foreground)] font-medium">+63 939 770 8497</span>
                    </p>
                  </div>
                </div>

                {/* Social Media Card */}
                <div className="rounded-2xl border border-[var(--border)] bg-black/30 dark:bg-white/[0.02] p-5 hover:border-blue-500/30 transition-all duration-200">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--foreground)] mb-3 flex items-center gap-2">
                    <FaLinkedin className="text-blue-500 text-xs" />
                    Social Media
                  </h3>
                  <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                    <p className="flex items-center gap-2">
                      LinkedIn: <a href="https://www.linkedin.com/in/kurth-angelo-espiritu-9076a6376/" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-blue-500 dark:hover:text-blue-400 transition-colors font-medium">Kurth Angelo Espiritu</a>
                    </p>
                    <p className="flex items-center gap-2">
                      GitHub: <a href="https://github.com/Ctrl-kurth" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-blue-500 dark:hover:text-blue-400 transition-colors font-medium">Ctrl-kurth</a>
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;

