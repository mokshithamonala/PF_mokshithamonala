import React from 'react';
import { X, FileText, Mail, Linkedin, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const ResumeModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-panel rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-white/20 relative shadow-2xl">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <FileText size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Resume Access</h3>
            <span className="text-xs text-blue-400 font-mono">Sai Mokshitha Monala</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          Thank you for your interest! To receive the latest updated PDF resume or discuss potential internship opportunities, please reach out directly via email or LinkedIn.
        </p>

        {/* Quick Contact Options */}
        <div className="space-y-3 mb-6">
          <a
            href={`mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Sai%20Mokshitha%20Monala`}
            className="flex items-center justify-between p-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 transition-colors text-white font-semibold text-sm"
          >
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>Request Resume via Email</span>
            </div>
            <ArrowUpRight size={16} />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/40 text-gray-200 hover:text-white transition-colors text-sm"
          >
            <div className="flex items-center gap-2">
              <Linkedin size={18} className="text-violet-400" />
              <span>Connect on LinkedIn</span>
            </div>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
