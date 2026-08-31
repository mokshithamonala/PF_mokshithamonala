import React, { useState } from 'react';
import { Code, Layout, Database, Terminal, BookOpen, Layers } from 'lucide-react';
import { skillCategories } from '../data/skills';

const categoryIcons: Record<string, React.ReactNode> = {
  Programming: <Code size={18} className="text-blue-400" />,
  'Web Development': <Layout size={18} className="text-cyan-400" />,
  'Database & Backend': <Database size={18} className="text-violet-400" />,
  'Core Computer Science': <Layers size={18} className="text-emerald-400" />,
  'Developer Tools': <Terminal size={18} className="text-amber-400" />,
  'Currently Learning': <BookOpen size={18} className="text-rose-400" />,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative bg-[#080c16]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-gradient">Competencies</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-2">
            Verified technologies, core computer science fundamentals, and development tools I work with.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((catGroup) => (
            <div
              key={catGroup.category}
              className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    {categoryIcons[catGroup.category] || <Code size={18} className="text-blue-400" />}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {catGroup.category}
                  </h3>
                </div>

                {/* Skill Badges Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {catGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
                      <span className="text-sm font-medium text-gray-200 group-hover:text-white">
                        {skill.name}
                      </span>
                      {skill.badge && (
                        <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                          {skill.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
