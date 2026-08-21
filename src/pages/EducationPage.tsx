import React, { useState, useEffect } from 'react';
import { EducationArticle } from '../types';
import { getEducationArticlesApi } from '../services/api';
import {
  Search,
  ShieldAlert,
  AlertTriangle,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  PhoneCall,
  Terminal,
} from 'lucide-react';

export const EducationPage: React.FC = () => {
  const [articles, setArticles] = useState<EducationArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<EducationArticle | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getEducationArticlesApi();
        setArticles(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredArticles = articles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      art.whatIsIt.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || art.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4 font-sans">
      {/* Detail Reader View */}
      {selectedArticle ? (
        <div className="space-y-5 animate-fadeIn">
          {/* Back button */}
          <button
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white bg-[#161B22] border border-slate-700 hover:border-slate-600 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Back to Threat Matrix</span>
          </button>

          {/* Article Header Card */}
          <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#0D1117] text-blue-400 border border-slate-700">
                TAXONOMY: {selectedArticle.category.replace('_', ' ')}
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                selectedArticle.severityLevel === 'CRITICAL'
                  ? 'bg-red-950 text-red-300 border-red-800'
                  : 'bg-orange-950 text-orange-300 border-orange-800'
              }`}>
                {selectedArticle.severityLevel} SEVERITY
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
              {selectedArticle.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              {selectedArticle.whatIsIt}
            </p>
          </div>

          {/* Warning Signs & Red Flags */}
          <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2.5">
              <div className="w-2 h-4 bg-amber-500 rounded-sm"></div>
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                Deception Markers & Behavioral Signatures
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {selectedArticle.commonWarningSigns.map((sign, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded bg-[#0D1117] border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5"
                >
                  <span className="text-amber-400 font-mono font-bold shrink-0 mt-0.5">⚠</span>
                  <span className="leading-relaxed font-sans">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Example Scenario & Breakdown */}
          {selectedArticle.exampleScenario && (
            <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2.5">
                <div className="w-2 h-4 bg-red-500 rounded-sm"></div>
                <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                  Forensic Scenario Vector: {selectedArticle.exampleScenario.title}
                </h2>
              </div>

              <div className="p-4 rounded bg-[#0D1117] border border-slate-800 space-y-3">
                <div className="text-xs text-slate-400 font-mono">
                  <strong className="text-slate-300 uppercase">Context Vector:</strong> {selectedArticle.exampleScenario.context}
                </div>

                <div className="p-3 rounded bg-[#161B22] border border-red-900/40 text-xs font-mono text-red-300">
                  "{selectedArticle.exampleScenario.messageText}"
                </div>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    IDENTIFIED PAYLOAD RED FLAGS:
                  </span>
                  {selectedArticle.exampleScenario.redFlags.map((rf, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
                      <span className="text-red-400 font-mono font-bold">•</span>
                      <span>{rf}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Prevention & Safe Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Safe habits */}
            <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase tracking-wider border-b border-slate-800/80 pb-2.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Protective Mitigation Measures</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {selectedArticle.howToStaySafe.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 font-sans">
                    <span className="text-emerald-400 font-mono font-bold">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* If victim */}
            <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-red-400 font-mono font-bold text-xs uppercase tracking-wider border-b border-slate-800/80 pb-2.5">
                <PhoneCall className="w-4 h-4" />
                <span>Incident Response Protocol</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {selectedArticle.whatToDoIfVictim.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 font-sans">
                    <span className="text-red-400 font-mono font-bold">!</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* Catalog List View */
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-1 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
              <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
                Threat Matrix & Scam Intelligence Encyclopedia
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Comprehensive threat dictionary cataloging social engineering tactics, deceptive markers, and incident remediation steps.
            </p>
          </div>

          {/* Search & Categories */}
          <div className="p-3.5 rounded-lg bg-[#161B22] border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-sm">
            <div className="md:col-span-8 relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics (e.g., WhatsApp job, SBI KYC, Ponzi, OTP)..."
                className="w-full pl-8 pr-3 py-1.5 text-xs font-mono bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 transition"
              />
            </div>
            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-1.5 px-2.5 text-xs font-mono bg-[#0D1117] text-slate-300 rounded border border-slate-700 focus:outline-none focus:border-blue-500 transition"
              >
                <option value="ALL">TAXONOMY: ALL CATEGORIES</option>
                <option value="PHISHING">PHISHING & SPOOFING</option>
                <option value="JOB_SCAM">FAKE JOB OFFERS</option>
                <option value="INVESTMENT_CRYPTO">CRYPTO & PONZI</option>
                <option value="OTP_FRAUD">OTP / 2FA THEFT</option>
                <option value="IMPERSONATION">IMPERSONATION</option>
                <option value="PRIZE_LOTTERY">PRIZE & LOTTERY</option>
                <option value="ONLINE_SHOPPING">E-COMMERCE</option>
                <option value="TECH_SUPPORT">TECH SUPPORT</option>
                <option value="ROMANCE_SCAM">ROMANCE FRAUD</option>
              </select>
            </div>
          </div>

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className="p-4 rounded-lg bg-[#161B22] border border-slate-800 hover:border-slate-700 transition cursor-pointer flex flex-col justify-between space-y-3 shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-semibold bg-[#0D1117] text-blue-400 border border-slate-700">
                      {art.category.replace('_', ' ')}
                    </span>
                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold border ${
                      art.severityLevel === 'CRITICAL'
                        ? 'bg-red-950 text-red-300 border-red-800'
                        : 'bg-orange-950 text-orange-300 border-orange-800'
                    }`}>
                      {art.severityLevel}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-200 font-mono hover:text-blue-400 transition leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">
                    {art.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-blue-400 pt-2 border-t border-slate-800/80">
                  <span>INSPECT GUIDE</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
