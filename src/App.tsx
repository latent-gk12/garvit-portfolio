import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { InteractiveMLPlayground } from './components/InteractiveMLPlayground';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AITerminal } from './components/AITerminal';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'house-price' | 'recommender' | 'expense'>('house-price');

  const handleSelectDemo = (demoId: 'house-price' | 'recommender' | 'expense') => {
    setActiveDemo(demoId);
  };

  return (
    <div className="relative min-h-screen bg-obsidian-950 text-slate-100 flex flex-col font-sans selection:bg-neural-emerald/20 selection:text-neural-emerald">
      
      {/* Navigation */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <About />
        <Skills />
        <Projects onSelectInteractiveDemo={handleSelectDemo} />
        <InteractiveMLPlayground initialDemo={activeDemo} />
        <ExperienceEducation />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Interactive Modals & Drawers */}
      <AITerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

    </div>
  );
};

export default App;
