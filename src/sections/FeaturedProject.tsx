import React from 'react';
import { Star, Github, Activity, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { featuredProject } from '../data/projects';

export const FeaturedProject: React.FC = () => {
  return (
    <section className="py-20 relative bg-gradient-to-b from-transparent via-blue-950/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Tag */}
        <div className="flex items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            Featured Case Study
          </div>
        </div>

        {/* Case Study Card */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-blue-500/30 relative overflow-hidden shadow-2xl">
          
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col">
              
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs uppercase font-mono tracking-widest text-blue-400 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                  {featuredProject.category} Project
                </span>
                {featuredProject.role && (
                  <span className="text-xs text-gray-400 font-mono">
                    Role: {featuredProject.role}
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                {featuredProject.title}
              </h3>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                {featuredProject.description}
              </p>

              {/* Problem & Solution Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/20">
                  <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider mb-2">
                    <ShieldAlert size={16} />
                    The Challenge
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {featuredProject.problem}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
                    <Sparkles size={16} />
                    The Solution
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {featuredProject.solution}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase text-gray-400 tracking-wider block mb-2">
                  Technologies Employed
                </span>
                <div className="flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono font-medium rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 text-sm"
                >
                  <Github size={18} />
                  View GitHub Repository
                </a>
              </div>

            </div>

            {/* Right Visual Panel */}
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#070b14]/90">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Activity className="text-blue-400 animate-pulse" size={20} />
                    <span className="text-sm font-bold text-white">System Architecture & Features</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Verified Repo
                  </span>
                </div>

                <div className="space-y-3">
                  {featuredProject.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                      <CheckCircle2 size={18} className="text-blue-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-200 leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
                  <span className="text-xs text-blue-300 font-medium">
                    "This is the project I am most proud of building, combining AI concepts with accessible healthcare workflows."
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
