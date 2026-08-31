import React, { useState } from 'react';
import { Github, Sparkles, X, ArrowUpRight } from 'lucide-react';
import { projects, Project } from '../data/projects';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);

  const filterCategories = ['All', 'Frontend', 'AI', 'Algorithms', 'Other'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Selected Works
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curated Software <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-2">
            Selected technical projects from GitHub cross-checked with frontend development, AI concepts, and algorithm design.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-semibold text-blue-400 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                      ★ Featured Case Study
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                {/* Key Features Bullets */}
                <div className="space-y-2 mb-6">
                  {project.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      <span className="text-xs text-gray-400 line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedProjectModal(project)}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                >
                  View Details & Architecture
                  <ArrowUpRight size={14} />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all"
                  title="View GitHub Repository"
                >
                  <Github size={18} />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Drawer for Project Details */}
        {selectedProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-white/20 relative max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedProjectModal(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono text-blue-400 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                  {selectedProjectModal.category}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {selectedProjectModal.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {selectedProjectModal.description}
              </p>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <h4 className="text-xs uppercase font-bold text-gray-400 mb-1">Problem</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{selectedProjectModal.problem}</p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <h4 className="text-xs uppercase font-bold text-gray-400 mb-1">Solution</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{selectedProjectModal.solution}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs uppercase font-bold text-gray-400 mb-2">Key Features</h4>
                <div className="space-y-2">
                  {selectedProjectModal.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <Sparkles size={14} className="text-blue-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProjectModal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all flex items-center gap-2"
                >
                  <Github size={18} />
                  Open GitHub Repository
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
