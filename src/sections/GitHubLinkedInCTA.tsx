import React from 'react';
import { Github, Linkedin, ArrowUpRight, Code, Users } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const GitHubLinkedInCTA: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GitHub CTA Card */}
          <div className="glass-panel rounded-3xl p-8 border border-white/10 hover:border-blue-500/40 transition-all group relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-white pointer-events-none">
              <Github size={160} />
            </div>

            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code size={24} />
              </div>

              <div className="text-xs uppercase font-mono tracking-widest text-blue-400 mb-2">
                Open Source & Repositories
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                More on GitHub
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                Explore my projects, code repositories, experiments, and open-source contributions directly on GitHub.
              </p>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 text-sm group-hover:shadow-blue-600/50"
            >
              <Github size={18} />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* LinkedIn CTA Card */}
          <div className="glass-panel rounded-3xl p-8 border border-white/10 hover:border-violet-500/40 transition-all group relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-white pointer-events-none">
              <Linkedin size={160} />
            </div>

            <div>
              <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>

              <div className="text-xs uppercase font-mono tracking-widest text-violet-400 mb-2">
                Professional Network
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                Let's Connect
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                Connect with me on LinkedIn to follow my learning journey, projects, virtual internships, and professional experiences.
              </p>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 transition-all shadow-lg shadow-violet-600/30 text-sm group-hover:shadow-violet-600/50"
            >
              <Linkedin size={18} />
              <span>View LinkedIn Profile</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
