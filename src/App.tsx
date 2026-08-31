import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { FeaturedProject } from './sections/FeaturedProject';
import { Projects } from './sections/Projects';
import { AchievementsCertifications } from './sections/AchievementsCertifications';
import { Education } from './sections/Education';
import { GitHubLinkedInCTA } from './sections/GitHubLinkedInCTA';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090e] text-gray-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Glass Navbar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Main Portfolio Sections */}
      <main>
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <FeaturedProject />
        <Projects />
        <AchievementsCertifications />
        <Education />
        <GitHubLinkedInCTA />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Request Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
