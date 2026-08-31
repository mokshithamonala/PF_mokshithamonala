import React from 'react';
import { Github, Linkedin, Mail, ArrowDown, ExternalLink, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import profileImg from '../assets/profile.jpg';

export const Hero: React.FC<{ onOpenResume: () => void }> = ({ onOpenResume }) => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0f_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
              <Sparkles size={14} className="text-blue-400 animate-pulse" />
              <span>GSSoC '26 Contributor & Infosys Virtual Intern</span>
            </div>

            {/* Greeting */}
            <span className="text-gray-400 text-lg font-medium tracking-wide mb-1">
              {personalInfo.greeting}
            </span>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4 leading-[1.1]">
              <span className="text-gradient">{personalInfo.name}</span>
            </h1>

            {/* Sub-headline */}
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 mb-6 flex flex-wrap items-center gap-2">
              <span className="text-blue-400">Computer Science Student</span>
              <span className="text-gray-600">•</span>
              <span className="text-violet-400">Frontend Developer</span>
              <span className="text-gray-600">•</span>
              <span className="text-cyan-400">AI Enthusiast</span>
            </h2>

            {/* Short Bio */}
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              {personalInfo.shortBio}
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              {/* Primary CTA */}
              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 flex items-center justify-center gap-2 group"
              >
                <span>View My Projects</span>
                <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* Secondary CTA */}
              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-gray-200 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>Download Resume</span>
                <ExternalLink size={16} className="text-gray-400" />
              </button>

              {/* Third CTA */}
              <a
                href="#contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-gray-300 hover:text-white transition-colors text-center border border-transparent hover:border-blue-500/20 hover:bg-blue-500/5"
              >
                Let's Connect
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 w-full">
              <span className="text-xs uppercase font-medium text-gray-500 tracking-wider">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all"
                title="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all"
                title="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>

          </div>

          {/* Right Profile Photo Frame */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative group w-full max-w-md">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500" />
              
              {/* Card Container */}
              <div className="relative glass-panel rounded-3xl p-3 border border-white/15 overflow-hidden shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gray-900">
                  <img
                    src={profileImg}
                    alt="Sai Mokshitha Monala"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-80" />

                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#0e131f]/90 border border-white/10 backdrop-blur-md flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-semibold text-gray-200">Open to Internship Roles</span>
                    </div>
                    <span className="text-[10px] text-blue-400 font-mono">2026 Batch</span>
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
