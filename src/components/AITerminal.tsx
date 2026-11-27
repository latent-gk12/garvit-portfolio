import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface AITerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AITerminal: React.FC<AITerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string[] | React.ReactNode }>>([
    {
      cmd: 'init',
      output: [
        'Garvit Sharma [AI/ML Neural Terminal v2.4.0]',
        'Connected to local workspace: Meerut, UP, India',
        'Type "help" or click one of the quick command buttons below to explore.'
      ]
    }
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [isOpen, history]);

  if (!isOpen) return null;

  const handleCommand = (rawCmd: string) => {
    sound.playTerminalKey();
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    let output: string[] | React.ReactNode = [];

    switch (cmd) {
      case 'help':
        output = [
          'AVAILABLE COMMANDS:',
          '  whoami          - Professional identity & summary',
          '  skills          - Technical skills & machine learning competencies',
          '  projects        - Deployed ML & engineering projects',
          '  education       - MIET Meerut & School Topper academic history',
          '  certifications  - AWS, Google, MeitY-NASSCOM, TCS credentials',
          '  metrics         - Quantitative ML evaluation metrics (R², MAE, RMSE)',
          '  contact         - Verified phone, email, and social coordinates',
          '  cat resume.txt  - Print formatted text resume',
          '  clear           - Clear terminal buffer',
          '  exit            - Close terminal session'
        ];
        break;

      case 'whoami':
        output = [
          `NAME: ${PERSONAL_INFO.name}`,
          `ROLE: ${PERSONAL_INFO.role}`,
          `LOCATION: ${PERSONAL_INFO.location}`,
          `SUMMARY: ${PERSONAL_INFO.headline}`,
          `STATUS: ${PERSONAL_INFO.availabilityStatus}`
        ];
        break;

      case 'skills':
        output = [
          'TECHNICAL STACK (VERIFIED):',
          '  • Programming: Python, Java',
          '  • Machine Learning: Regression, Classification, Preprocessing, Feature Engineering, EDA, Model Evaluation',
          '  • Libraries: NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, Flask, Streamlit',
          '  • Developer Tools: Jupyter Notebook, VS Code, Power BI, MS Office',
          '  • Generative AI: ChatGPT, Claude, NotebookLM, Gamma AI'
        ];
        break;

      case 'projects':
        output = PROJECTS.map(
          (p) => `[${p.category.toUpperCase()}] ${p.title} (${p.technologies.slice(0, 3).join(', ')}) -> ${p.githubUrl}`
        );
        break;

      case 'education':
        output = [
          'ACADEMIC HISTORY:',
          `  1. ${EDUCATION_DATA[0].institution} (${EDUCATION_DATA[0].period})`,
          `     ${EDUCATION_DATA[0].degree} — ${EDUCATION_DATA[0].field}`,
          `     Grade: ${EDUCATION_DATA[0].grade}`,
          `  2. ${EDUCATION_DATA[1].institution} (Class XII, 2023)`,
          `     Score: ${EDUCATION_DATA[1].grade} — 🏆 School Topper`,
          `  3. ${EDUCATION_DATA[2].institution} (Class X, 2021)`,
          `     Score: ${EDUCATION_DATA[2].grade} — 🏆 School Topper`
        ];
        break;

      case 'certifications':
        output = CERTIFICATIONS_DATA.map(
          (c) => `[${c.date}] ${c.title} — ${c.issuer} (${c.category})`
        );
        break;

      case 'metrics':
        output = [
          'VALIDATION RESULTS (House Price Prediction Regression):',
          '  • Target Metric: R² Score = 0.892 (High explainability)',
          '  • Mean Absolute Error (MAE): $14,200',
          '  • Root Mean Squared Error (RMSE): $18,500',
          '  • Cosine Similarity Recommender Query Latency: < 15ms'
        ];
        break;

      case 'contact':
        output = [
          'CONTACT & PROFILES:',
          `  • Phone:    ${PERSONAL_INFO.phone}`,
          `  • Email:    ${PERSONAL_INFO.email}`,
          `  • LinkedIn: ${PERSONAL_INFO.linkedin}`,
          `  • GitHub:   ${PERSONAL_INFO.github}`,
          `  • Location: ${PERSONAL_INFO.location}`
        ];
        break;

      case 'cat resume.txt':
        output = [
          '==============================================================',
          'GARVIT SHARMA — Aspiring AI/ML Engineer',
          'Meerut, Uttar Pradesh, India | GarvitSharma1199@gmail.com',
          '==============================================================',
          'EDUCATION: B.Tech CSE (AI/ML) @ MIET (Exp. 2028, CGPA 7.7)',
          'HONORS: 2x School Topper (89.8% & 90.1%)',
          'SKILLS: Python, Java, Scikit-learn, Pandas, NumPy, Flask, Streamlit',
          'PROJECTS: House Price Prediction, Movie Recommender, Expense Tracker',
          'CERTIFICATIONS: AWS GenAI, Google Ambassador, MeitY EDA, TCS iON'
        ];
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      default:
        output = [
          `bash: command not found: "${rawCmd}".`,
          'Type "help" to see available commands or click quick suggestions below.'
        ];
        break;
    }

    setHistory((prev) => [...prev, { cmd: rawCmd, output }]);
    setInput('');
  };

  const quickCommands = ['whoami', 'skills', 'projects', 'education', 'certifications', 'metrics', 'contact'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-obsidian-950/80 backdrop-blur-md">
      <div
        className={`w-full rounded-2xl bg-obsidian-900 border border-white/20 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-w-6xl h-[92vh]' : 'max-w-3xl h-[620px]'
        }`}
      >
        {/* Terminal Title Bar */}
        <div className="bg-obsidian-950 px-4 py-3 border-b border-white/10 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80 transition-opacity"
              aria-label="Close terminal"
            />
            <button
              onClick={() => {
                sound.playClick();
                setIsExpanded(!isExpanded);
              }}
              className="w-3 h-3 rounded-full bg-yellow-500 hover:opacity-80 transition-opacity"
              aria-label="Toggle full size"
            />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1.5">
              <TerminalIcon size={13} className="text-neural-cyan" />
              garvit@neural-shell:~$
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setIsExpanded(!isExpanded);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Terminal Output Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto font-mono text-xs sm:text-sm space-y-4 bg-obsidian-950/90 text-slate-200">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center gap-2 text-neural-cyan font-semibold">
                <span className="text-neural-emerald">garvit@portfolio:~$</span>
                <span>{item.cmd}</span>
              </div>
              <div className="text-slate-300 pl-4 space-y-0.5 leading-relaxed">
                {Array.isArray(item.output) ? (
                  item.output.map((line, lIdx) => (
                    <div key={lIdx} className={line.startsWith(' ') ? 'text-slate-400' : 'text-slate-200'}>
                      {line}
                    </div>
                  ))
                ) : (
                  <div>{item.output}</div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Quick Command Suggestions */}
        <div className="bg-obsidian-900/90 border-t border-white/5 px-4 py-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-mono text-slate-400 mr-1 flex items-center gap-1">
            <Sparkles size={11} className="text-neural-cyan" />
            Quick:
          </span>
          {quickCommands.map((qc) => (
            <button
              key={qc}
              onClick={() => handleCommand(qc)}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[11px] font-mono border border-white/5 transition-colors"
            >
              {qc}
            </button>
          ))}
        </div>

        {/* Input Prompt */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
          }}
          className="bg-obsidian-950 px-4 py-3 border-t border-white/10 flex items-center gap-2"
        >
          <span className="font-mono text-xs text-neural-emerald">garvit@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or command..."
            className="flex-1 bg-transparent font-mono text-xs sm:text-sm text-white focus:outline-none placeholder-slate-400"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-neural-emerald/10 text-neural-emerald hover:bg-neural-emerald/20 transition-colors"
          >
            <CornerDownLeft size={14} />
          </button>
        </form>
      </div>
    </div>
  );
};
