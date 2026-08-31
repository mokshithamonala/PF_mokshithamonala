import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, Send, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Trigger mailto with prefilled details
      const mailtoUrl = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`;
      window.location.href = mailtoUrl;
      setFormSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#070a12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build <span className="text-gradient">Something Together</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
            I'm always interested in learning, building meaningful software, contributing to open source, and exploring opportunities in software and frontend development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Communication Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Email Box */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/40 text-xs font-medium text-gray-300 hover:text-white transition-all flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs uppercase font-mono tracking-wider text-gray-400 mb-1">Direct Email</div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg font-bold text-white hover:text-blue-400 transition-colors break-all"
              >
                {personalInfo.email}
              </a>
            </div>

            {/* Social Links List */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="text-xs uppercase font-mono tracking-wider text-gray-400 mb-2">
                Connect Across Platforms
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all text-gray-200 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Github size={20} className="text-blue-400" />
                  <div>
                    <div className="text-sm font-bold">GitHub</div>
                    <div className="text-xs text-gray-400 font-mono">@mokshithamonala</div>
                  </div>
                </div>
                <span className="text-xs text-blue-400">Visit &rarr;</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/40 hover:bg-violet-500/10 transition-all text-gray-200 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={20} className="text-violet-400" />
                  <div>
                    <div className="text-sm font-bold">LinkedIn</div>
                    <div className="text-xs text-gray-400 font-mono">Sai Mokshitha Monala</div>
                  </div>
                </div>
                <span className="text-xs text-violet-400">Connect &rarr;</span>
              </a>
            </div>

            {/* Quick Mailto CTA */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all shadow-lg shadow-blue-600/30 text-center flex items-center justify-center gap-2"
            >
              <Send size={18} />
              <span>Get In Touch (Send Email)</span>
            </a>

          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative">
            <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-xs text-gray-400 mb-6">
              Fill out your details below to open your default email client with your message pre-filled.
            </p>

            {formSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
                <Sparkles size={28} className="text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Opening Email Client...</h4>
                <p className="text-xs text-gray-300">
                  Your message draft has been prepared. If your email client doesn't open automatically, feel free to email directly at{' '}
                  <strong className="text-emerald-400">{personalInfo.email}</strong>.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-500"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Mokshitha, I'd like to discuss..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 text-sm"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
