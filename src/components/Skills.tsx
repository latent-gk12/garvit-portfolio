import React, { useState } from 'react';
import { Search, Sparkles, Code, Cpu, Database, Wrench, Bot, Users, Globe2, Check } from 'lucide-react';
import { SKILL_CATEGORIES, SOFT_SKILLS, LANGUAGES } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    const matchesCategory = selectedCategory === 'all' || selectedCategory === cat.category;
    if (!matchesCategory) return null;

    const filteredSkills = cat.skills.filter((skill) =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.focus.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filteredSkills.length === 0) return null;

    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Machine Learning & Data Science':
        return <Cpu size={16} className="text-neural-emerald" />;
      case 'Libraries & Frameworks':
        return <Database size={16} className="text-neural-cyan" />;
      case 'Programming Languages':
        return <Code size={16} className="text-neural-violet" />;
      case 'Developer Tools & Workspaces':
        return <Wrench size={16} className="text-amber-400" />;
      case 'AI Tools & Generative Ecosystem':
        return <Bot size={16} className="text-neural-cyan" />;
      default:
        return <Sparkles size={16} className="text-neural-emerald" />;
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Advanced':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-neural-emerald/15 text-neural-emerald border border-neural-emerald/30 font-semibold">
            ADVANCED
          </span>
        );
      case 'Core':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-neural-cyan/15 text-neural-cyan border border-neural-cyan/30 font-semibold">
            CORE
          </span>
        );
      case 'Practitioner':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-neural-violet/15 text-neural-violet border border-neural-violet/30 font-semibold">
            APPLIED
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-cyan font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-cyan" />
              02 // Technical Competencies
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Skills & <span className="text-gradient-emerald-cyan">Technical Stack</span>
            </h2>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search skills (e.g. Scikit, EDA, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-obsidian-900/90 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-neural-cyan/50 focus:ring-1 focus:ring-neural-cyan/50 transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-400 hover:text-white"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => {
              sound.playClick();
              setSelectedCategory('all');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedCategory === 'all'
                ? 'bg-neural-emerald/20 border border-neural-emerald/40 text-neural-emerald font-semibold'
                : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.category}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.category);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.category
                  ? 'bg-neural-cyan/20 border border-neural-cyan/40 text-neural-cyan font-semibold'
                  : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {getCategoryIcon(cat.category)}
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Skills Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredCategories.map((catGroup) => {
            if (!catGroup) return null;
            return (
              <div
                key={catGroup.category}
                className="rounded-2xl bg-obsidian-900/70 border border-white/10 p-6 backdrop-blur-sm flex flex-col justify-between hover:border-white/20 transition-all"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                      {getCategoryIcon(catGroup.category)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold font-display text-white">{catGroup.category}</h3>
                      <p className="text-[11px] text-slate-400">{catGroup.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-2.5 mt-5">
                    {catGroup.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-neural-cyan/30 hover:bg-white/[0.06] transition-all group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-xs sm:text-sm text-slate-200 group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          {getLevelBadge(skill.level)}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-mono leading-relaxed">
                          {skill.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Count */}
                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>VERIFIED DOMAIN</span>
                  <span className="text-slate-400">{catGroup.skills.length} competencies</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft Skills & Languages Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Soft Skills */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-obsidian-900/50 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Users size={16} className="text-neural-emerald" />
              <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider">
                Professional & Analytical Soft Skills
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-5">
              Trained in structured communication and technical presentation (TCS iON certified) combined with high-conviction problem solving and teamwork.
            </p>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((skill) => (
                <div
                  key={skill}
                  className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 flex items-center gap-2 hover:border-neural-emerald/40 hover:text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neural-emerald/60" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-obsidian-900/50 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe2 size={16} className="text-neural-cyan" />
                <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider">
                  Languages
                </h3>
              </div>
              <div className="space-y-3">
                {LANGUAGES.map((lang) => (
                  <div key={lang.language} className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="font-semibold text-xs text-white flex items-center justify-between">
                      <span>{lang.language}</span>
                      <Check size={14} className="text-neural-emerald" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {lang.proficiency}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[10px] font-mono text-slate-400 pt-3 border-t border-white/5 mt-4">
              Global communication ready
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
