import React from 'react';
import { Award, Trophy, ShieldCheck, CheckCircle } from 'lucide-react';
import { achievementsList } from '../data/achievements';
import { certificationsList } from '../data/certifications';

export const AchievementsCertifications: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative bg-[#080c16]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Recognitions & Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-2">
            Verified academic milestones, hackathon participation, and technical certifications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Top Achievements Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Trophy className="text-amber-400" size={22} />
            Verified Achievements & Hackathons
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievementsList.map((item) => (
              <div
                key={item.title}
                className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-amber-500/30 transition-all flex items-start gap-4 group"
              >
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Award size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono uppercase font-bold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                      {item.roleTag}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">{item.year}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-gray-400 mb-2">
                    {item.organization}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Certifications Grid */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShieldCheck className="text-blue-400" size={22} />
            Technical Certifications & Workshops
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificationsList.map((cert) => (
              <div
                key={cert.name}
                className="glass-panel rounded-xl p-4 border border-white/10 hover:border-blue-500/30 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-blue-400 shrink-0" />
                  <div>
                    <h5 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                      {cert.name}
                    </h5>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">{cert.issuer}</span>
                      <span className="text-[10px] text-gray-500 font-mono">• {cert.year}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 text-blue-300 border border-white/10 shrink-0">
                  {cert.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
