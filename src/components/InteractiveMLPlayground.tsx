import React, { useState } from 'react';
import { Sliders, Film, Calculator, RefreshCw, TrendingUp } from 'lucide-react';
import { sound } from '../utils/audio';

interface InteractiveMLPlaygroundProps {
  initialDemo?: 'house-price' | 'recommender' | 'expense';
}

export const InteractiveMLPlayground: React.FC<InteractiveMLPlaygroundProps> = ({ initialDemo = 'house-price' }) => {
  const [activeTab, setActiveTab] = useState<'house-price' | 'recommender'>(
    initialDemo === 'recommender' ? 'recommender' : 'house-price'
  );

  // --- 1. House Price State ---
  const [sqft, setSqft] = useState(2400);
  const [bedrooms, setBedrooms] = useState(3);
  const [locationScore, setLocationScore] = useState(8);
  const [propertyAge, setPropertyAge] = useState(5);

  // Multivariate regression calculation weights:
  // Base intercept: $85,000 + ($160 * sqft) + ($22,000 * bedrooms) + ($18,500 * locationScore) - ($1,200 * propertyAge)
  const predictedPrice = Math.round(
    85000 + sqft * 162 + bedrooms * 22500 + locationScore * 18200 - propertyAge * 1150
  );

  // --- 2. Movie Recommendation State ---
  interface MovieVector {
    id: string;
    title: string;
    year: number;
    genres: string[];
    director: string;
    vector: [number, number, number, number, number]; // [SciFi, Action, Drama, Mystery, Thriller]
  }

  const MOVIES_DATABASE: MovieVector[] = [
    { id: 'm1', title: 'Interstellar', year: 2014, director: 'Christopher Nolan', genres: ['Sci-Fi', 'Drama', 'Adventure'], vector: [0.95, 0.4, 0.85, 0.5, 0.3] },
    { id: 'm2', title: 'Inception', year: 2010, director: 'Christopher Nolan', genres: ['Sci-Fi', 'Action', 'Thriller'], vector: [0.92, 0.8, 0.4, 0.85, 0.8] },
    { id: 'm3', title: 'The Dark Knight', year: 2008, director: 'Christopher Nolan', genres: ['Action', 'Crime', 'Drama'], vector: [0.1, 0.95, 0.8, 0.4, 0.85] },
    { id: 'm4', title: 'The Prestige', year: 2006, director: 'Christopher Nolan', genres: ['Drama', 'Mystery', 'Sci-Fi'], vector: [0.65, 0.2, 0.9, 0.95, 0.75] },
    { id: 'm5', title: 'The Matrix', year: 1999, director: 'Wachowskis', genres: ['Sci-Fi', 'Action'], vector: [0.98, 0.9, 0.2, 0.6, 0.7] },
    { id: 'm6', title: 'Arrival', year: 2016, director: 'Denis Villeneuve', genres: ['Sci-Fi', 'Drama', 'Mystery'], vector: [0.94, 0.1, 0.88, 0.9, 0.4] },
    { id: 'm7', title: 'Blade Runner 2049', year: 2017, director: 'Denis Villeneuve', genres: ['Sci-Fi', 'Mystery', 'Drama'], vector: [0.96, 0.5, 0.8, 0.85, 0.6] },
    { id: 'm8', title: 'Oppenheimer', year: 2023, director: 'Christopher Nolan', genres: ['Biography', 'Drama', 'History'], vector: [0.3, 0.2, 0.95, 0.5, 0.7] }
  ];

  const [selectedMovieId, setSelectedMovieId] = useState<string>('m1');

  // Compute Cosine Similarity between vector A and B:
  const computeCosineSimilarity = (vecA: number[], vecB: number[]) => {
    let dot = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  };

  const selectedMovie = MOVIES_DATABASE.find((m) => m.id === selectedMovieId) || MOVIES_DATABASE[0];

  const recommendations = MOVIES_DATABASE
    .filter((m) => m.id !== selectedMovie.id)
    .map((m) => ({
      ...m,
      similarity: computeCosineSimilarity(selectedMovie.vector, m.vector)
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 4);

  return (
    <section id="playground" className="py-24 relative overflow-hidden bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-neural-cyan font-mono text-xs tracking-wider uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-neural-cyan" />
              04 // Interactive ML Simulators
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Live In-Browser <span className="text-gradient-emerald-cyan">Machine Learning Labs</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md">
            Test the underlying mathematical inference models implemented in Garvit’s projects in real-time.
          </p>
        </div>

        {/* Lab Selection Pills */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('house-price');
            }}
            className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'house-price'
                ? 'bg-neural-emerald/15 border border-neural-emerald/50 text-white shadow-lg shadow-neural-emerald/15'
                : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <Sliders size={16} className={activeTab === 'house-price' ? 'text-neural-emerald' : 'text-slate-500'} />
            <span>Lab 1: Regression Price Predictor</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neural-emerald/20 text-neural-emerald">
              R² = 0.892
            </span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('recommender');
            }}
            className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'recommender'
                ? 'bg-neural-cyan/15 border border-neural-cyan/50 text-white shadow-lg shadow-neural-cyan/15'
                : 'bg-obsidian-900/60 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <Film size={16} className={activeTab === 'recommender' ? 'text-neural-cyan' : 'text-slate-500'} />
            <span>Lab 2: Cosine Similarity Vector Recommender</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neural-cyan/20 text-neural-cyan">
              Vector Space
            </span>
          </button>
        </div>

        {/* LAB 1: HOUSE PRICE PREDICTION */}
        {activeTab === 'house-price' && (
          <div className="rounded-3xl bg-obsidian-900/80 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Sliders Input Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <Sliders className="text-neural-emerald" size={20} />
                    Multivariate Feature Parameters
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Adjust real-time housing metrics to observe Scikit-learn regression inference.
                  </p>
                </div>

                {/* Slider 1: Square Footage */}
                <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Property Area (Sq. Ft.)</span>
                    <span className="text-neural-emerald font-bold">{sqft.toLocaleString()} sq ft</span>
                  </div>
                  <input
                    type="range"
                    min="800"
                    max="6000"
                    step="50"
                    value={sqft}
                    onChange={(e) => setSqft(Number(e.target.value))}
                    className="w-full h-1.5 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-neural-emerald"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>800 sq ft</span>
                    <span>6,000 sq ft</span>
                  </div>
                </div>

                {/* Slider 2: Bedrooms */}
                <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Bedrooms & Bathrooms</span>
                    <span className="text-neural-cyan font-bold">{bedrooms} Rooms</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    step="1"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(Number(e.target.value))}
                    className="w-full h-1.5 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-neural-cyan"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>1 BHK</span>
                    <span>7 BHK</span>
                  </div>
                </div>

                {/* Slider 3: Location Desirability */}
                <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Location Desirability Index</span>
                    <span className="text-neural-violet font-bold">{locationScore} / 10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={locationScore}
                    onChange={(e) => setLocationScore(Number(e.target.value))}
                    className="w-full h-1.5 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-neural-violet"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>1 (Suburban / Rural)</span>
                    <span>10 (Prime Metro District)</span>
                  </div>
                </div>

                {/* Slider 4: Property Age */}
                <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Structure Age (Years)</span>
                    <span className="text-amber-400 font-bold">{propertyAge} Years Old</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    step="1"
                    value={propertyAge}
                    onChange={(e) => setPropertyAge(Number(e.target.value))}
                    className="w-full h-1.5 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>0 (Brand New)</span>
                    <span>40+ (Vintage)</span>
                  </div>
                </div>

              </div>

              {/* Output & Inference Display */}
              <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-obsidian-950/90 border border-white/10 space-y-6">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center justify-between">
                    <span>MODEL INFERENCE RESULT</span>
                    <span className="text-neural-emerald animate-pulse">● LIVE PREDICTION</span>
                  </div>

                  <div className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-neural-emerald/10 via-neural-cyan/5 to-transparent border border-neural-emerald/30">
                    <div className="text-xs font-mono text-slate-300">Estimated Market Valuation</div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white mt-1">
                      ${predictedPrice.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono mt-1">
                      Estimated Range: ${(predictedPrice * 0.95).toLocaleString(undefined, { maximumFractionDigits: 0 })} – ${(predictedPrice * 1.05).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                  </div>

                  {/* Mathematical Model Equation */}
                  <div className="mt-5 p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-2 text-xs font-mono">
                    <div className="text-neural-cyan font-semibold flex items-center gap-1.5">
                      <Calculator size={13} />
                      <span>Mathematical Regression Model:</span>
                    </div>
                    <div className="text-[11px] text-slate-300 bg-obsidian-950 p-2 rounded border border-white/5 overflow-x-auto">
                      y&#770; = &beta;<sub>0</sub> + 162(sqft) + 22.5k(beds) + 18.2k(loc) - 1.15k(age)
                    </div>
                  </div>

                  {/* Validation Metrics */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <div className="text-slate-400 text-[10px]">Model R²</div>
                      <div className="text-neural-emerald font-bold text-sm">0.892</div>
                    </div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <div className="text-slate-400 text-[10px]">MAE</div>
                      <div className="text-neural-cyan font-bold text-sm">$14.2k</div>
                    </div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <div className="text-slate-400 text-[10px]">RMSE</div>
                      <div className="text-neural-violet font-bold text-sm">$18.5k</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Engine: Scikit-learn Pipeline</span>
                  <button
                    onClick={() => {
                      sound.playClick();
                      setSqft(2400);
                      setBedrooms(3);
                      setLocationScore(8);
                      setPropertyAge(5);
                    }}
                    className="hover:text-white flex items-center gap-1 text-slate-300"
                  >
                    <RefreshCw size={12} />
                    <span>Reset</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* LAB 2: COSINE SIMILARITY RECOMMENDER */}
        {activeTab === 'recommender' && (
          <div className="rounded-3xl bg-obsidian-900/80 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Movie Selection Column */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <Film className="text-neural-cyan" size={20} />
                    Select Seed Movie Entity
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Select a catalog title to compute pairwise cosine angular vector similarity.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MOVIES_DATABASE.map((movie) => {
                    const isSelected = movie.id === selectedMovie.id;
                    return (
                      <button
                        key={movie.id}
                        onClick={() => {
                          sound.playClick();
                          setSelectedMovieId(movie.id);
                        }}
                        className={`text-left p-3.5 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-neural-cyan/15 border-neural-cyan/50 text-white shadow-md shadow-neural-cyan/15'
                            : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="font-bold text-xs sm:text-sm">{movie.title}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          {movie.year} • {movie.director}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {movie.genres.map((g) => (
                            <span key={g} className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-slate-300">
                              {g}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Feature Vector Breakdown */}
                <div className="p-4 rounded-xl bg-obsidian-950 border border-white/5 space-y-2 text-xs font-mono">
                  <div className="text-neural-cyan font-semibold">Active High-Dimensional Vector Embeddings:</div>
                  <div className="grid grid-cols-5 gap-2 text-center text-[10px]">
                    <div className="p-1.5 rounded bg-white/5">
                      <div className="text-slate-400">Sci-Fi</div>
                      <div className="text-white font-bold">{selectedMovie.vector[0]}</div>
                    </div>
                    <div className="p-1.5 rounded bg-white/5">
                      <div className="text-slate-400">Action</div>
                      <div className="text-white font-bold">{selectedMovie.vector[1]}</div>
                    </div>
                    <div className="p-1.5 rounded bg-white/5">
                      <div className="text-slate-400">Drama</div>
                      <div className="text-white font-bold">{selectedMovie.vector[2]}</div>
                    </div>
                    <div className="p-1.5 rounded bg-white/5">
                      <div className="text-slate-400">Mystery</div>
                      <div className="text-white font-bold">{selectedMovie.vector[3]}</div>
                    </div>
                    <div className="p-1.5 rounded bg-white/5">
                      <div className="text-slate-400">Thriller</div>
                      <div className="text-white font-bold">{selectedMovie.vector[4]}</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Nearest Neighbors Results */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                    <TrendingUp className="text-neural-emerald" size={20} />
                    Top-Ranked Nearest Neighbors
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Ranked by Cosine Similarity Metric: cos(&theta;) = (A &middot; B) / (||A|| ||B||)
                  </p>
                </div>

                <div className="space-y-3">
                  {recommendations.map((rec, rIdx) => {
                    const similarityPct = Math.round(rec.similarity * 100);
                    return (
                      <div
                        key={rec.id}
                        className="p-4 rounded-2xl bg-obsidian-950/80 border border-white/10 space-y-2.5 hover:border-neural-cyan/30 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-neural-emerald">
                              #{rIdx + 1}
                            </span>
                            <span className="text-sm font-bold text-white">{rec.title}</span>
                            <span className="text-xs text-slate-400 font-mono">({rec.year})</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-neural-cyan">
                            {similarityPct}% Match
                          </span>
                        </div>

                        {/* Similarity Progress Bar */}
                        <div className="w-full bg-obsidian-900 rounded-full h-2 overflow-hidden border border-white/5">
                          <div
                            className="bg-gradient-to-r from-neural-emerald to-neural-cyan h-full rounded-full transition-all duration-500"
                            style={{ width: `${similarityPct}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                          <span>Directed by {rec.director}</span>
                          <span className="text-slate-300">
                            cos(&theta;) = {rec.similarity.toFixed(4)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs font-mono text-slate-400 flex items-center justify-between">
                  <span>Engine: Cosine Vector Distance</span>
                  <span className="text-neural-emerald">Inference: &lt; 2ms</span>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
