import React, { useState } from 'react';
import { Github, Sparkles, Activity, Layers, ArrowUpRight, Play, CheckCircle2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { sound } from '../utils/audio';

interface ProjectsProps {
  onSelectInteractiveDemo: (demoId: 'house-price' | 'recommender' | 'expense') => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectInteractiveDemo }) => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);

  const handleOpenDemo = (demoId?: 'house-price' | 'recommender' | 'expense') => {
    sound.playClick();
    if (demoId) {
      onSelectInteractiveDemo(demoId);
      const elem = document.querySelector('#playground');
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-obsidian-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-emerald font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-emerald" />
              03 // Engineering Showcase
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Featured <span className="text-gradient-emerald-cyan">Machine Learning & Systems</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Production-oriented Python implementations with statistical evaluation, feature preprocessing, and vector algebra.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="rounded-3xl bg-obsidian-900/80 border border-white/10 overflow-hidden hover:border-white/20 transition-all shadow-2xl backdrop-blur-md group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
                
                {/* Left Column: Core Narrative */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-neural-emerald border border-neural-emerald/30 font-semibold">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      PROJECT 0{idx + 1}
                    </span>
                    {project.interactiveDemoId && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neural-cyan/15 text-neural-cyan border border-neural-cyan/30 flex items-center gap-1">
                        <Sparkles size={11} />
                        Live Playground Available
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-white group-hover:text-neural-cyan transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {project.description}
                  </p>

                  {/* Problem & Solution Mini Callouts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase">
                        Problem Addressed
                      </div>
                      <p className="text-xs text-slate-400 leading-normal">
                        {project.problemStatement}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                      <div className="text-[11px] font-mono text-neural-emerald font-semibold uppercase">
                        Engineered Solution
                      </div>
                      <p className="text-xs text-slate-400 leading-normal">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    {project.interactiveDemoId && (
                      <button
                        onClick={() => handleOpenDemo(project.interactiveDemoId)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-neural-emerald to-neural-cyan text-obsidian-950 hover:shadow-lg hover:shadow-neural-emerald/20 transition-all font-mono"
                      >
                        <Play size={13} fill="currentColor" />
                        <span>Launch Interactive Lab</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        sound.playClick();
                        setSelectedCaseStudy(project);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all"
                    >
                      <Layers size={14} className="text-neural-cyan" />
                      <span>Deep Architecture</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={15} />
                      <span>Source</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>

                {/* Right Column: Key Metrics & Technical Breakdown */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-6 rounded-2xl bg-obsidian-950/80 border border-white/10 space-y-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                        <Activity size={14} className="text-neural-emerald" />
                        <span>Quantitative Validation</span>
                      </div>
                      <span className="text-[10px] font-mono text-neural-cyan">
                        ML PIPELINE SPECS
                      </span>
                    </div>

                    {/* Metrics List */}
                    {project.metrics && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="text-[11px] text-slate-400 font-mono">{m.label}</div>
                            <div className="text-base font-bold font-mono text-white mt-0.5">
                              {m.value}
                            </div>
                            {m.detail && (
                              <div className="text-[10px] text-neural-emerald font-mono mt-0.5">
                                {m.detail}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Key Pipeline Highlights */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                        Key Features Implemented:
                      </div>
                      <div className="space-y-1.5">
                        {project.keyFeatures.map((kf, kfIdx) => (
                          <div key={kfIdx} className="text-xs text-slate-300 flex items-start gap-2">
                            <CheckCircle2 size={13} className="text-neural-emerald shrink-0 mt-0.5" />
                            <span>{kf}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Deep Dive Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl rounded-3xl bg-obsidian-900 border border-white/15 p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-neural-emerald/15 text-neural-emerald border border-neural-emerald/30">
                  {selectedCaseStudy.category}
                </span>
                <h3 className="text-2xl font-bold font-display text-white mt-2">
                  {selectedCaseStudy.title}
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {selectedCaseStudy.subtitle}
                </p>
              </div>

              <button
                onClick={() => {
                  sound.playClick();
                  setSelectedCaseStudy(null);
                }}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 border border-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Architecture Details */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono text-neural-cyan uppercase tracking-wider">
                Full Technical Architecture Breakdown
              </h4>
              <div className="space-y-3">
                {selectedCaseStudy.architectureDetails.map((detail, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="font-mono text-neural-emerald font-bold shrink-0">0{idx + 1}.</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Tools & Libraries Deployed
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedCaseStudy.technologies.map((t) => (
                  <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-lg bg-obsidian-950 border border-white/10 text-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <a
                href={selectedCaseStudy.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-neural-emerald hover:underline"
              >
                <Github size={14} />
                <span>View Repository on GitHub</span>
              </a>

              <button
                onClick={() => {
                  sound.playClick();
                  setSelectedCaseStudy(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 text-white hover:bg-white/15"
              >
                Close Case Study
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
