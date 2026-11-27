import React from 'react';
import { X, Printer } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-obsidian-950/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white">
      <div className="relative w-full max-w-4xl rounded-3xl bg-obsidian-900 border border-white/20 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Modal Controls Bar */}
        <div className="bg-obsidian-950 px-6 py-4 border-b border-white/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-neural-emerald/15 text-neural-emerald border border-neural-emerald/30 font-semibold">
              ORIGINAL RESUME SPEC
            </span>
            <span className="text-xs font-mono text-slate-400">Garvit_Sharma_Resume.pdf</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-mono text-white transition-colors"
            >
              <Printer size={14} />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Document Canvas */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 bg-white text-slate-900 font-sans print:p-0 print:overflow-visible">
          
          {/* Header */}
          <div className="text-center border-b pb-4 border-slate-300">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display uppercase">
              {PERSONAL_INFO.name}
            </h1>
            <div className="text-sm font-semibold text-sky-800 italic mt-0.5">
              {PERSONAL_INFO.role}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-700 mt-2 font-mono">
              <span>{PERSONAL_INFO.phone}</span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-700 hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span>•</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs font-mono text-sky-700 mt-1">
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn: in/garvit-sharma
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub: github.com/latent-gk12
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed text-justify">
              Aspiring AI/ML Engineer pursuing a B.Tech in Computer Science & Engineering (AI/ML) with hands-on experience in <strong>Python</strong>, <strong>Machine Learning</strong>, and <strong>Data Science</strong>. Skilled in building end-to-end ML projects covering data preprocessing, feature engineering, model evaluation, and deployment using <strong>Scikit-learn</strong>, <strong>Pandas</strong>, and <strong>Flask/Streamlit</strong>. Strong foundation in analytical thinking and problem-solving, with a keen interest in Generative AI and a consistent record of applying modern AI tools to real-world use cases. Seeking to contribute technical rigor and continuous-learning mindset to an AI/ML engineering role.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Education
            </h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>Meerut Institute of Engineering and Technology (MIET)</span>
                  <span className="font-normal italic text-slate-600">Expected Graduation: 2028</span>
                </div>
                <div className="text-xs text-slate-800 italic">
                  Bachelor of Technology (B.Tech) — Computer Science & Engineering (AI/ML)
                </div>
                <div className="text-xs font-semibold text-slate-800">
                  CGPA: 7.7 / 10
                </div>
              </div>

              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>Netaji Subhash Inter College</span>
                  <span className="font-normal italic text-slate-600">2023</span>
                </div>
                <div className="text-xs text-slate-800">
                  Senior Secondary (Class XII) — UP Board
                </div>
                <div className="text-xs font-semibold text-slate-900">
                  Percentage: 89.8% 🏆 School Topper
                </div>
              </div>

              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>Netaji Subhash Inter College</span>
                  <span className="font-normal italic text-slate-600">2021</span>
                </div>
                <div className="text-xs text-slate-800">
                  Secondary (Class X) — UP Board
                </div>
                <div className="text-xs font-semibold text-slate-900">
                  Percentage: 90.1% 🏆 School Topper
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Technical Skills
            </h2>
            <div className="space-y-1 text-xs text-slate-800 leading-normal">
              <div>
                <strong>Programming Languages:</strong> Python, Java
              </div>
              <div>
                <strong>Machine Learning:</strong> ML Fundamentals, Data Preprocessing, Regression, Classification, Feature Engineering, Model Evaluation, Exploratory Data Analysis (EDA)
              </div>
              <div>
                <strong>Libraries & Frameworks:</strong> NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, Flask, Streamlit
              </div>
              <div>
                <strong>Tools:</strong> Jupyter Notebook, VS Code, MS Excel, MS Word, MS PowerPoint, Power BI
              </div>
              <div>
                <strong>AI Tools:</strong> ChatGPT, Claude, NotebookLM, Gamma AI
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Projects
            </h2>
            <div className="space-y-3">
              {/* Expense Tracker */}
              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>Expense Tracker</span>
                  <span className="font-normal italic text-slate-600">Python</span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-0.5 mt-0.5">
                  <li>Developed a Python application to record and manage daily expenses with category-wise organization.</li>
                  <li>Implemented expense categorization and structured data storage using file handling.</li>
                  <li>Applied core Python fundamentals and modular programming to build a maintainable codebase.</li>
                </ul>
              </div>

              {/* House Price Prediction */}
              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>House Price Prediction</span>
                  <span className="font-normal italic text-slate-600">Python | Pandas | NumPy | Scikit-learn | Matplotlib</span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-0.5 mt-0.5">
                  <li>Built a machine learning regression model to predict house prices from structured housing data.</li>
                  <li>Performed data cleaning, feature engineering, and exploratory data analysis (EDA) to improve model inputs.</li>
                  <li>Evaluated model performance using regression metrics (R², MAE/RMSE) and visualized prediction results.</li>
                </ul>
              </div>

              {/* Movie Recommendation System */}
              <div>
                <div className="flex justify-between items-start text-xs font-bold text-slate-900">
                  <span>Movie Recommendation System</span>
                  <span className="font-normal italic text-slate-600">Python | Pandas | Scikit-learn</span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-0.5 mt-0.5">
                  <li>Developed a content-based recommendation engine using cosine similarity on movie metadata.</li>
                  <li>Processed and engineered features from movie metadata to generate personalized recommendations.</li>
                  <li>Applied similarity-based algorithms to improve recommendation relevance and accuracy.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Certifications
            </h2>
            <ul className="list-disc list-outside pl-4 text-xs text-slate-800 space-y-0.5">
              <li>AWS Educate — Introduction to Generative AI (2026)</li>
              <li>Google Student Ambassador Program — Pitch Night Edition, Participation Certificate (2026)</li>
              <li>AI Tools & ChatGPT Workshop — be10x (June 2026)</li>
              <li>Exploratory Data Analysis — FutureSkills Prime (MeitY–NASSCOM) (July 2026)</li>
              <li>Generative AI Mastermind — Outskill (2026)</li>
              <li>Machine Learning — Tutedude (June 2026)</li>
              <li>Presentation Skills — TCS iON, Tata Consultancy Services (July 2026)</li>
            </ul>
          </div>

          {/* Soft Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Soft Skills
            </h2>
            <p className="text-xs text-slate-800">
              Problem Solving • Analytical Thinking • Critical Thinking • Communication • Teamwork • Adaptability • Time Management • Continuous Learning • Leadership • Presentation Skills
            </p>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-2 font-mono">
              Languages
            </h2>
            <p className="text-xs text-slate-800">
              English • Hindi
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
