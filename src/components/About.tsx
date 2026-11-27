import React, { useState } from 'react';
import { Brain, Compass, CheckCircle2, Layers, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'philosophy' | 'workflow'>('profile');

  const tabs = [
    { id: 'profile', label: 'Professional Profile', icon: Brain },
    { id: 'philosophy', label: 'Engineering Philosophy', icon: Compass },
    { id: 'workflow', label: 'End-to-End ML Pipeline', icon: Layers },
  ] as const;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-obsidian-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-emerald font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-emerald" />
              01 // Narrative & Core Identity
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              About <span className="text-gradient-emerald-cyan">Garvit Sharma</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Bridging analytical data exploration, algorithm optimization, and production-ready Python pipelines.
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-neural-emerald/20 to-neural-cyan/20 border border-neural-emerald/40 text-white shadow-lg shadow-neural-emerald/10'
                    : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-neural-emerald' : 'text-slate-500'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Story Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {activeTab === 'profile' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="p-6 rounded-2xl bg-obsidian-900/80 border border-white/10 space-y-4">
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <Brain className="text-neural-cyan" size={20} />
                    Aspiring AI/ML Engineer with an Analytical Foundation
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    {PERSONAL_INFO.bio[0]}
                  </p>
                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                    {PERSONAL_INFO.bio[1]}
                  </p>
                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                    {PERSONAL_INFO.bio[2]}
                  </p>
                </div>

                {/* Key Strengths Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-obsidian-900/50 border border-white/5 space-y-2">
                    <div className="text-xs font-mono text-neural-emerald uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 size={14} />
                      Data Preprocessing & EDA
                    </div>
                    <p className="text-xs text-slate-400">
                      Deep expertise in exploratory data analysis (EDA), anomaly mitigation, feature transformations, and distribution audits.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-obsidian-900/50 border border-white/5 space-y-2">
                    <div className="text-xs font-mono text-neural-cyan uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 size={14} />
                      Scikit-learn & Python ML
                    </div>
                    <p className="text-xs text-slate-400">
                      Constructing clean pipelines from raw tabular data to cross-validated estimators and quantitative metric evaluation.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'philosophy' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="p-6 rounded-2xl bg-obsidian-900/80 border border-white/10 space-y-4">
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <Compass className="text-neural-emerald" size={20} />
                    Engineering Principles: Quality Over Hype
                  </h3>
                  <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                    <div className="border-l-2 border-neural-emerald pl-4 space-y-1">
                      <span className="font-semibold text-white block">1. Mathematical Grounding First</span>
                      <p className="text-xs text-slate-400">
                        Understanding what happens behind estimators—from linear algebraic matrix projections to cosine similarity vector geometry and loss function minimization.
                      </p>
                    </div>

                    <div className="border-l-2 border-neural-cyan pl-4 space-y-1">
                      <span className="font-semibold text-white block">2. Data Quality Determines Model Quality</span>
                      <p className="text-xs text-slate-400">
                        Garbage in, garbage out. A model is only as credible as its preprocessing, collinearity management, and leak-free feature engineering pipelines.
                      </p>
                    </div>

                    <div className="border-l-2 border-neural-violet pl-4 space-y-1">
                      <span className="font-semibold text-white block">3. Modular, Production-Minded Code</span>
                      <p className="text-xs text-slate-400">
                        Notebooks are for experimentation; production code demands modular functions, structured file handling, defensive validation, and REST API encapsulation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'workflow' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="p-6 rounded-2xl bg-obsidian-900/80 border border-white/10 space-y-5">
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <Layers className="text-neural-cyan" size={20} />
                    End-to-End Machine Learning Lifecycle
                  </h3>
                  
                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-neural-emerald/20 text-neural-emerald font-bold">01</span>
                      <div>
                        <div className="text-slate-200 font-semibold">Data Ingestion & Hygiene</div>
                        <div className="text-slate-400 text-[11px]">Pandas, NumPy, missing data imputation, outlier detection, data integrity validation.</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-neural-cyan/20 text-neural-cyan font-bold">02</span>
                      <div>
                        <div className="text-slate-200 font-semibold">Exploratory Analysis (EDA) & Feature Engineering</div>
                        <div className="text-slate-400 text-[11px]">Matplotlib, Seaborn, one-hot encoding, feature interaction, normalization & scaling.</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-neural-violet/20 text-neural-violet font-bold">03</span>
                      <div>
                        <div className="text-slate-200 font-semibold">Modeling & Vector Computation</div>
                        <div className="text-slate-400 text-[11px]">Scikit-learn regression/classification estimators, Cosine Similarity matrices, parameter tuning.</div>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">04</span>
                      <div>
                        <div className="text-slate-200 font-semibold">Evaluation & Deployment</div>
                        <div className="text-slate-400 text-[11px]">R², MAE, RMSE metrics, Flask REST services, interactive Streamlit dashboards.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Quick Credential & Highlight Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Academic Pedigree Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-obsidian-900 to-obsidian-950 border border-white/10 space-y-4 shadow-xl">
              <div className="text-xs font-mono text-neural-cyan uppercase tracking-wider flex items-center justify-between">
                <span>Academic Record</span>
                <span className="px-2 py-0.5 rounded bg-neural-cyan/15 text-neural-cyan text-[10px]">
                  Verified Resume
                </span>
              </div>

              <div className="space-y-3">
                <div className="pb-3 border-b border-white/5">
                  <div className="text-xs text-slate-400">Undergraduate Degree</div>
                  <div className="text-white font-bold text-sm">B.Tech in Computer Science & Engineering (AI/ML)</div>
                  <div className="text-xs text-slate-300">Meerut Institute of Engineering and Technology (MIET)</div>
                  <div className="text-[11px] font-mono text-neural-emerald mt-1 font-semibold">CGPA: 7.7 / 10 • Exp. 2028</div>
                </div>

                <div className="pb-3 border-b border-white/5">
                  <div className="text-xs text-slate-400">Class XII (Senior Secondary) — UP Board</div>
                  <div className="text-white font-bold text-sm flex items-center justify-between">
                    <span>Netaji Subhash Inter College</span>
                    <span className="text-amber-400 font-mono text-xs">89.8%</span>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded mt-1 border border-amber-500/20">
                    <Award size={12} />
                    <span>🏆 School Topper Distinction</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-400">Class X (Secondary) — UP Board</div>
                  <div className="text-white font-bold text-sm flex items-center justify-between">
                    <span>Netaji Subhash Inter College</span>
                    <span className="text-amber-400 font-mono text-xs">90.1%</span>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded mt-1 border border-amber-500/20">
                    <Award size={12} />
                    <span>🏆 School Topper Distinction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact & Geographic Location Card */}
            <div className="p-5 rounded-2xl bg-obsidian-900/60 border border-white/10 text-xs font-mono space-y-2.5">
              <div className="text-slate-400 text-[11px] uppercase tracking-wider">Base of Operations</div>
              <div className="text-white text-sm font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neural-emerald" />
                Meerut, Uttar Pradesh, India
              </div>
              <div className="text-slate-400 text-[11px] pt-1">
                Open to on-site in NCR / Pan-India & remote AI/ML engineering internships.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
