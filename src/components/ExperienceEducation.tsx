import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const ExperienceEducation: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-obsidian-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-emerald font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-emerald" />
              05 // Academic Progression
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Education & <span className="text-gradient-emerald-cyan">Scholastic Honors</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Formal foundations in Artificial Intelligence, Machine Learning, and continuous academic excellence.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 space-y-12">
          {EDUCATION_DATA.map((edu, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              
              {/* Timeline Node */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-obsidian-900 border-2 border-neural-cyan flex items-center justify-center text-neural-cyan shadow-lg shadow-neural-cyan/20 group-hover:border-neural-emerald group-hover:text-neural-emerald transition-colors">
                {idx === 0 ? <GraduationCap size={15} /> : <Award size={15} />}
              </div>

              {/* Education Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-900/80 border border-white/10 hover:border-white/20 transition-all shadow-xl backdrop-blur-md space-y-4">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-neural-cyan flex items-center gap-2">
                      <Calendar size={13} />
                      <span>{edu.period}</span>
                      <span className="text-slate-600">•</span>
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                      {edu.degree} {edu.field && `— ${edu.field}`}
                    </h3>

                    <div className="text-sm font-medium text-slate-300 mt-0.5">
                      {edu.institution}
                    </div>
                  </div>

                  {/* Grade Badge */}
                  <div className="inline-flex flex-col items-start sm:items-end">
                    <span className="text-base sm:text-lg font-mono font-bold text-neural-emerald px-3.5 py-1 rounded-xl bg-neural-emerald/10 border border-neural-emerald/30">
                      {edu.grade}
                    </span>
                    {edu.highlight && (
                      <span className="text-xs font-mono text-amber-300 mt-1.5 flex items-center gap-1">
                        {edu.highlight}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullets / Details */}
                {edu.details && (
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {edu.details.map((bullet, bIdx) => (
                      <div key={bIdx} className="text-xs sm:text-sm text-slate-400 flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 size={14} className="text-neural-cyan shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* Continuous Learning Philosophy Banner */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-obsidian-900 via-obsidian-900/90 to-obsidian-900 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-neural-emerald/10 border border-neural-emerald/30 text-neural-emerald">
              <BookOpen size={20} />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Undergraduate Research & Active Study</div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">
                Specializing in AI/ML at MIET Meerut • Expected Graduation Class of 2028
              </div>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300">
            Current CGPA: 7.7 / 10
          </span>
        </div>

      </div>
    </section>
  );
};
