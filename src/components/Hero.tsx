import React from 'react';
import { ArrowDownRight, Terminal, Github, Linkedin, Mail, Download, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { NeuralCanvas } from './NeuralCanvas';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenTerminal }) => {
  const scrollTo = (id: string) => {
    sound.playClick();
    const elem = document.querySelector(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Neural Canvas & Ambient Gradients */}
      <NeuralCanvas />

      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neural-emerald/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neural-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neural-violet/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-neural-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-7">
            
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-obsidian-900/90 border border-white/10 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neural-emerald opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neural-emerald" />
              </span>
              <span className="text-xs font-mono font-medium text-slate-300">
                {PERSONAL_INFO.availabilityStatus}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neural-cyan/15 text-neural-cyan border border-neural-cyan/30">
                MIET 2028
              </span>
            </div>

            {/* Oversized Typography Identity */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-mono tracking-widest text-neural-cyan uppercase flex items-center justify-center sm:justify-start gap-2">
                <Cpu size={15} className="text-neural-emerald" />
                <span>Specialized in AI/ML & Data Science</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.08]">
                Garvit <span className="text-gradient-emerald-cyan">Sharma</span>
              </h1>
              
              <p className="text-lg sm:text-xl font-medium text-slate-300 max-w-2xl leading-relaxed">
                {PERSONAL_INFO.headline}
              </p>
            </div>

            {/* Narrative Sub-copy */}
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed font-sans">
              Pursuing B.Tech in CSE (AI/ML) at MIET Meerut. Hands-on expertise building end-to-end ML pipelines—spanning feature engineering, exploratory data analysis, regression modeling, and cosine-similarity recommendation engines.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5 pt-2">
              <button
                onClick={() => scrollTo('#projects')}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-neural-emerald via-neural-cyan to-neural-emerald bg-[length:200%_auto] text-obsidian-950 shadow-xl shadow-neural-emerald/20 hover:shadow-neural-emerald/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore ML Projects</span>
                <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenTerminal();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-mono font-medium rounded-xl bg-obsidian-900/90 text-slate-200 border border-white/15 hover:border-neural-cyan/50 hover:bg-white/5 hover:text-white transition-all shadow-md group"
              >
                <Terminal size={16} className="text-neural-cyan group-hover:rotate-6 transition-transform" />
                <span>$ ai-terminal</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-xl bg-white/5 text-slate-300 border border-white/10 hover:border-white/25 hover:text-white hover:bg-white/10 transition-all"
              >
                <Download size={15} />
                <span>Resume CV</span>
              </button>
            </div>

            {/* Verified Social & Contact Coordinates */}
            <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-5 text-xs font-mono text-slate-400">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="flex items-center gap-1.5 hover:text-neural-emerald transition-colors"
              >
                <Github size={15} />
                <span>github.com/latent-gk12</span>
              </a>
              <span className="hidden sm:inline text-slate-700">•</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="flex items-center gap-1.5 hover:text-neural-cyan transition-colors"
              >
                <Linkedin size={15} />
                <span>in/garvit-sharma</span>
              </a>
              <span className="hidden sm:inline text-slate-700">•</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => sound.playClick()}
                className="flex items-center gap-1.5 hover:text-slate-200 transition-colors"
              >
                <Mail size={15} />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Interactive ML Architecture Card & Metrics Visual */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* High-Tech Terminal Card */}
            <div className="relative rounded-2xl bg-obsidian-900/90 border border-white/10 p-5 shadow-2xl backdrop-blur-xl overflow-hidden group hover:border-neural-cyan/40 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neural-emerald/10 rounded-full blur-2xl group-hover:bg-neural-cyan/20 transition-all pointer-events-none" />
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  <span className="text-[11px] font-mono text-slate-400 ml-2">pipeline_engine.py</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-neural-emerald border border-neural-emerald/30">
                  ACTIVE
                </span>
              </div>

              {/* Code Snippet */}
              <div className="font-mono text-xs text-left space-y-2 text-slate-300">
                <div className="text-slate-500"># Model Training & Inference</div>
                <div>
                  <span className="text-neural-violet">from</span> sklearn.pipeline <span className="text-neural-violet">import</span> Pipeline
                </div>
                <div>
                  <span className="text-neural-violet">from</span> sklearn.metrics <span className="text-neural-violet">import</span> r2_score, mean_squared_error
                </div>
                <div className="pt-2 text-slate-400">
                  model = Pipeline([<br />
                  &nbsp;&nbsp;(<span className="text-neural-emerald">'scaler'</span>, StandardScaler()),<br />
                  &nbsp;&nbsp;(<span className="text-neural-emerald">'regressor'</span>, LinearRegression())<br />
                  ])
                </div>
                <div className="pt-1 text-neural-cyan flex items-center justify-between">
                  <span>&gt;&gt; Validation R²: 0.892</span>
                  <span className="text-[10px] text-slate-400">Loss: 0.041</span>
                </div>
              </div>

              {/* Mini Pipeline Flow */}
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                <div className="p-1.5 rounded bg-white/5 border border-white/5">
                  <div className="text-slate-400">Data Preprocess</div>
                  <div className="text-neural-emerald font-semibold">Clean / Impute</div>
                </div>
                <div className="p-1.5 rounded bg-white/5 border border-white/5">
                  <div className="text-slate-400">Feature Eng.</div>
                  <div className="text-neural-cyan font-semibold">Transform</div>
                </div>
                <div className="p-1.5 rounded bg-white/5 border border-white/5">
                  <div className="text-slate-400">Deployment</div>
                  <div className="text-neural-violet font-semibold">Streamlit/Flask</div>
                </div>
              </div>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-2 gap-3 text-left">
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-obsidian-900/70 border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
                >
                  <div className="text-lg sm:text-xl font-bold font-display text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-300">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">{stat.sub}</div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
