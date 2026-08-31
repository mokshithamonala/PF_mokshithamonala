import React from 'react';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { educationList } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Academic Track
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-2">
            Verified educational background from secondary school through undergraduate computer science studies.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationList.map((edu) => (
            <div
              key={edu.degree}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                    <Calendar size={14} className="text-blue-400" />
                    {edu.period}
                  </span>
                  {edu.scoreLabel && edu.score && (
                    <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold font-mono">
                      {edu.scoreLabel}: {edu.score}
                    </div>
                  )}
                </div>

                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap size={24} />
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {edu.degree}
                </h3>

                <div className="text-sm font-semibold text-violet-400 mb-4">
                  {edu.institution}
                </div>

                <p className="text-xs text-gray-300 leading-relaxed mb-4">
                  {edu.details}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-500 font-mono">
                <span>Verified Academic Record</span>
                <BookOpen size={14} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
