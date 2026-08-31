import React from 'react';
import { GraduationCap, Building2, GitBranch, Target, Cpu } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic Foundation & <span className="text-gradient">Technical Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Top Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Main Narrative Card */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-white pointer-events-none">
              <Cpu size={140} />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Target className="text-blue-400" size={24} />
              Building Practical Software & Exploring AI
            </h3>

            <p className="text-gray-300 text-base leading-relaxed mb-4">
              I am a third-year Computer Science and Engineering student at{' '}
              <strong className="text-white font-semibold">Amrita Vishwa Vidyapeetham</strong>.
              My primary technical focus centers around frontend application development, software engineering fundamentals, and exploring AI-driven tools.
            </p>

            <p className="text-gray-300 text-base leading-relaxed mb-6">
              Currently, I am expanding my practical knowledge as a virtual intern in the{' '}
              <strong className="text-blue-400 font-semibold">Infosys Springboard Virtual Internship 7.0 (Batch 1)</strong>{' '}
              and actively contributing as an Open Source Contributor in{' '}
              <strong className="text-violet-400 font-semibold">GirlScript Summer of Code (GSSoC 2026)</strong>{' '}
              under the AI/Agents track.
            </p>

            {/* Sub Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider block mb-1">
                  Current Academic Status
                </span>
                <span className="text-white font-medium text-sm">3rd Year B.Tech CSE (2024–2028)</span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider block mb-1">
                  Active Learning
                </span>
                <span className="text-white font-medium text-sm">Cryptography & Computer Networks</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid - 3 Cards Adjusted */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            
            {/* Card 1: Degree */}
            <div className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-blue-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <GraduationCap size={22} />
              </div>
              <div className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Degree</div>
              <div className="text-lg font-bold text-white mt-1">B.Tech CSE</div>
              <div className="text-xs text-gray-400 mt-1">3rd Year Computer Science</div>
            </div>

            {/* Card 2: University */}
            <div className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-violet-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Building2 size={22} />
              </div>
              <div className="text-xs font-semibold uppercase text-gray-400 tracking-wider">University</div>
              <div className="text-base font-bold text-white mt-1 leading-snug">Amrita Vishwa Vidyapeetham</div>
              <div className="text-xs text-gray-400 mt-1">2024–2028 Batch</div>
            </div>

            {/* Card 3: Open Source */}
            <div className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-emerald-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <GitBranch size={22} />
              </div>
              <div className="text-xs font-semibold uppercase text-gray-400 tracking-wider">Open Source</div>
              <div className="text-base font-bold text-white mt-1">GSSoC 2026</div>
              <div className="text-xs text-gray-400 mt-1">AI/Agents Track Contributor</div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
