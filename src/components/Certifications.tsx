import React, { useState } from 'react';
import { CheckCircle, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Certifications: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', 'GenAI & LLMs', 'Machine Learning', 'Data Analysis', 'Leadership & Professional'];

  const filteredCerts = CERTIFICATIONS_DATA.filter((c) =>
    filter === 'all' ? true : c.category === filter
  );

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-cyan font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-cyan" />
              06 // Verified Credentials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Certifications & <span className="text-gradient-emerald-cyan">Industry Accreditations</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Validated technical coursework from AWS, Google, Ministry of Electronics & IT (MeitY–NASSCOM), and TCS.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setFilter(cat);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === cat
                  ? 'bg-neural-cyan/20 border border-neural-cyan/50 text-neural-cyan font-semibold shadow-sm'
                  : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'all' ? `All Credentials (${CERTIFICATIONS_DATA.length})` : cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-obsidian-900/70 border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl backdrop-blur-sm group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-neural-emerald border border-neural-emerald/30 font-semibold">
                    {cert.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{cert.date}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold font-display text-white group-hover:text-neural-cyan transition-colors">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-medium text-slate-400 mt-1 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-neural-cyan" />
                    <span>{cert.issuer}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {cert.description}
                </p>

                {/* Skills gained */}
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Core Competencies:</div>
                  <div className="flex flex-wrap gap-1">
                    {cert.skillsGained.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified Ribbon */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="text-slate-400">{cert.verificationBadge}</span>
                <span className="text-neural-emerald flex items-center gap-1 font-semibold">
                  <CheckCircle size={13} />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
