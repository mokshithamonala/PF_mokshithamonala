import React from 'react';
import { Briefcase, Calendar, CheckCircle2, GitPullRequest, Building } from 'lucide-react';
import { experiences } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Professional Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Internships & <span className="text-gradient">Open Source</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-2">
            Real-world software engineering learning, frontend development, and open-source contributions.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-500 -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.title}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Point */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-0 w-9 h-9 rounded-full bg-[#090d16] border-2 border-blue-500 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/30 z-10">
                    {exp.type.includes('Open Source') ? (
                      <GitPullRequest size={18} />
                    ) : (
                      <Briefcase size={18} />
                    )}
                  </div>

                  {/* Timeline Content Box */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-blue-500/40 transition-all duration-300 relative group">
                      
                      {/* Top Meta Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                          <Building size={12} />
                          {exp.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-gray-400 font-mono">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                        {exp.title}
                      </h3>
                      <div className="text-sm font-semibold text-violet-400 mb-4">
                        {exp.role}
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Key Highlights Bullets */}
                      <div className="space-y-2 mb-5">
                        {exp.highlights.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                            <span className="text-xs text-gray-300 leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
