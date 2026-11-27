import React, { useState, useEffect } from 'react';
import { Terminal, Volume2, VolumeX, Menu, X, FileText, Send } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundActive, setSoundActive] = useState(sound.isEnabled());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const enabled = sound.toggle();
    setSoundActive(enabled);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'ML Labs', href: '#playground', badge: 'Interactive' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian-950/85 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/50 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={() => sound.playClick()}
            className="group flex items-center space-x-2.5 text-left focus:outline-none focus:ring-2 focus:ring-neural-cyan/50 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-neural-emerald/20 via-neural-cyan/20 to-neural-violet/20 border border-white/15 flex items-center justify-center transition-transform group-hover:scale-105 group-hover:border-neural-emerald/50">
              <span className="font-mono font-bold text-sm text-gradient-emerald-cyan">GS</span>
            </div>
            <div>
              <div className="font-display font-bold text-slate-100 text-sm tracking-tight flex items-center gap-1.5">
                Garvit Sharma
                <span className="w-1.5 h-1.5 rounded-full bg-neural-emerald animate-pulse" />
              </div>
              <div className="text-[10px] font-mono text-slate-400 tracking-wider">
                AI/ML ENGINEER
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 border border-white/10 bg-obsidian-900/60 backdrop-blur-md rounded-full px-4 py-1.5 shadow-inner">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="relative px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white rounded-full transition-colors flex items-center gap-1.5 hover:bg-white/5"
              >
                {link.name}
                {link.badge && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-neural-emerald/15 text-neural-emerald border border-neural-emerald/30">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Utility Actions */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={soundActive ? 'Mute Sound Effects' : 'Enable Sound Feedback'}
              aria-label={soundActive ? 'Mute Sound Effects' : 'Enable Sound Feedback'}
              className={`p-2 rounded-lg border transition-colors ${
                soundActive
                  ? 'border-neural-emerald/40 text-neural-emerald bg-neural-emerald/10'
                  : 'border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {soundActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Terminal Quick Button */}
            {onOpenTerminal && (
              <button
                onClick={() => {
                  sound.playClick();
                  onOpenTerminal();
                }}
                title="Open AI Command Terminal"
                className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-neural-cyan hover:border-neural-cyan/40 hover:bg-neural-cyan/5 transition-colors"
              >
                <Terminal size={16} />
              </button>
            )}

            {/* Resume Button */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium font-mono text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-neural-cyan/40 rounded-lg transition-all shadow-sm"
            >
              <FileText size={14} className="text-neural-cyan" />
              <span>Resume</span>
            </button>

            {/* Contact CTA */}
            <button
              onClick={() => handleLinkClick('#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-obsidian-950 bg-gradient-to-r from-neural-emerald to-neural-cyan hover:from-neural-emerald/90 hover:to-neural-cyan/90 rounded-lg shadow-lg shadow-neural-emerald/15 hover:shadow-neural-emerald/25 transition-all transform hover:-translate-y-0.5"
            >
              <Send size={13} />
              <span>Contact</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleSound}
              aria-label="Sound Toggle"
              className="p-2 rounded-lg border border-white/10 text-slate-400"
            >
              {soundActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle menu"
              className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-obsidian-900/95 backdrop-blur-xl border-b border-white/10 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="text-left px-3 py-2.5 text-xs font-medium text-slate-200 hover:text-neural-cyan bg-white/5 rounded-lg border border-white/5 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-neural-emerald/20 text-neural-emerald">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium font-mono text-slate-200 bg-white/5 border border-white/15 rounded-lg"
            >
              <FileText size={15} className="text-neural-cyan" />
              <span>View Full Resume</span>
            </button>

            {onOpenTerminal && (
              <button
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono text-neural-emerald bg-neural-emerald/10 border border-neural-emerald/30 rounded-lg"
              >
                <Terminal size={15} />
                <span>Launch Interactive Terminal</span>
              </button>
            )}

            <button
              onClick={() => handleLinkClick('#contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-obsidian-950 bg-gradient-to-r from-neural-emerald to-neural-cyan rounded-lg"
            >
              <Send size={14} />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
