import React from 'react';
import { ActiveTab } from '../types';
import {
  Globe,
  Image as ImageIcon,
  MessageSquareWarning,
  ArrowRight,
  Zap,
  Lock,
  Terminal,
  Activity,
} from 'lucide-react';

interface LandingPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectSample: (text: string, type: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveTab, onSelectSample }) => {
  const sampleScams = [
    {
      label: 'Bank KYC Suspension Notice',
      type: 'SMS',
      snippet: 'URGENT: Your State Bank account 4821 has been blocked due to KYC non-compliance. Update KYC now at https://sbi-secure-kyc.top/verify to avoid permanent suspension within 2 hours.',
      tag: 'CRITICAL',
      tagColor: 'bg-red-950 text-red-300 border-red-800',
    },
    {
      label: 'Remote Data Entry $45/hr WhatsApp',
      type: 'Job Offer',
      snippet: 'Dear Danish, We reviewed your LinkedIn profile and selected you for Remote Data Entry Officer ($45/hour). No interview needed. Deposit $150 onboarding materials fee via USDT to start today.',
      tag: 'HIGH_RISK',
      tagColor: 'bg-orange-950 text-orange-300 border-orange-800',
    },
    {
      label: '$50,000 Lottery Winner Notice',
      type: 'Social Media',
      snippet: 'Congratulations! You have won a $50,000 cash prize in our international lucky draw. Pay $99 registration tax immediately to release your payout.',
      tag: 'HIGH_RISK',
      tagColor: 'bg-orange-950 text-orange-300 border-orange-800',
    },
    {
      label: 'Netflix Billing Payment Hold',
      type: 'Email',
      snippet: 'Your Netflix subscription payment failed. Your account will be closed in 12 hours. Update billing credentials at http://netflix-billing-update-account.xyz/login.php',
      tag: 'CRITICAL',
      tagColor: 'bg-red-950 text-red-300 border-red-800',
    },
    {
      label: 'Routine Colleague Morning Sync',
      type: 'Email',
      snippet: 'Hi team, please find attached the quarterly project review slides for tomorrow’s morning sync at 10 AM. Let me know if any updates are required before the presentation.',
      tag: 'BENIGN_SAFE',
      tagColor: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    },
  ];

  return (
    <div className="space-y-12 py-4 md:py-6 font-sans max-w-7xl mx-auto">
      {/* 1. Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-5 px-4 pt-4">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono font-medium bg-[#161B22] text-blue-400 border border-slate-700">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="uppercase tracking-widest text-[11px]">SCAMSHIELD ENGINE v2.4 // THREAT INTELLIGENCE</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight font-mono">
          EVIDENCE-BASED <span className="text-blue-400">SCAM TELEMETRY</span> & HEURISTIC ANALYSIS
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Inspect suspicious SMS vectors, spear-phishing emails, counterfeit URLs, and OCR screenshot messages with deterministic deception rule checks and deep generative reasoning.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setActiveTab('analyze-text')}
            className="flex items-center gap-2 px-4 py-2 rounded font-mono uppercase tracking-wider text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition shadow-sm"
          >
            <MessageSquareWarning className="w-3.5 h-3.5" />
            <span>Analyze Text Payload</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setActiveTab('check-url')}
            className="flex items-center gap-2 px-4 py-2 rounded font-mono uppercase tracking-wider text-xs font-semibold bg-[#161B22] hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
          >
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>Verify URL Target</span>
          </button>

          <button
            onClick={() => setActiveTab('screenshot')}
            className="flex items-center gap-2 px-4 py-2 rounded font-mono uppercase tracking-wider text-xs font-semibold bg-[#161B22] hover:bg-slate-800 text-slate-200 border border-slate-700 transition"
          >
            <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
            <span>Upload Screenshot OCR</span>
          </button>
        </div>
      </section>

      {/* 2. Interactive Quick Sample Benchmarks */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
              <div>
                <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                  Curated Scenario Test Vectors
                </h2>
                <p className="text-xs text-slate-400 font-sans">
                  Select a known deception payload to execute immediate threat triage:
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-slate-500">1-CLICK BENCHMARKS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {sampleScams.map((sample, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onSelectSample(sample.snippet, sample.type);
                  setActiveTab('analyze-text');
                }}
                className="p-3.5 rounded bg-[#0D1117] border border-slate-800 hover:border-slate-700 transition cursor-pointer flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-slate-200 font-mono">
                      {sample.label}
                    </span>
                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold border shrink-0 ${sample.tagColor}`}>
                      {sample.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-mono bg-[#161B22] p-2 rounded border border-slate-800 text-[11px]">
                    "{sample.snippet}"
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-blue-400 font-mono pt-1 border-t border-slate-800/60">
                  <span>VECTOR: {sample.type.toUpperCase()}</span>
                  <span className="flex items-center gap-1 hover:underline">
                    TEST →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How ScamShield Works (3-Step Pipeline) */}
      <section className="max-w-6xl mx-auto px-4 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <div className="w-2 h-4 bg-cyan-500 rounded-sm"></div>
          <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
            Forensic Inspection Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase text-blue-400">
              <span>STAGE_01</span>
              <Activity className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-xs font-bold text-slate-200 uppercase font-mono">Multi-Vector Ingestion</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Ingest raw SMS payloads, email headers, target URLs, and screenshot chats. Real-time OCR extracts embedded text with zero client data logging.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase text-cyan-400">
              <span>STAGE_02</span>
              <Terminal className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-xs font-bold text-slate-200 uppercase font-mono">Heuristic & AI Ensemble</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Deterministic rule checks identify psychological urgency, authority impersonation, and fraudulent domain anomalies combined with semantic model reasoning.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase text-purple-400">
              <span>STAGE_03</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-xs font-bold text-slate-200 uppercase font-mono">Explainable Verdict</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Outputs a 0–100 threat index, confidence interval, verbatim quote evidence, structured checklist of warning indicators, and prescriptive defense actions.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Scam Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-purple-500 rounded-sm"></div>
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
              Recognized Threat Taxonomies
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('learn')}
            className="text-xs font-mono uppercase text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            <span>Education Matrix →</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { title: 'PHISHING & SPOOFING', desc: 'Counterfeit login portals, lookalike domains' },
            { title: 'FAKE JOB OFFERS', desc: 'Advance onboarding fees & task traps' },
            { title: 'CRYPTO & PONZI', desc: 'Guaranteed high yield & fake bot trading' },
            { title: 'OTP & PIN FRAUD', desc: 'Urgent social engineering security theft' },
            { title: 'TECH SUPPORT POPUPS', desc: 'Fake malware alerts with toll-free numbers' },
            { title: 'LOTTERY & PRIZES', desc: 'Unsolicited awards requiring upfront taxes' },
            { title: 'E-COMMERCE FRAUD', desc: 'Clearance storefronts requiring wire payments' },
            { title: 'AUTHORITY IMPERSONATION', desc: 'Government, legal, or banking pressure' },
          ].map((cat, i) => (
            <div
              key={i}
              onClick={() => setActiveTab('learn')}
              className="p-3 rounded bg-[#161B22] border border-slate-800 hover:border-slate-700 transition cursor-pointer space-y-1"
            >
              <div className="text-xs font-bold text-slate-200 font-mono">{cat.title}</div>
              <div className="text-[11px] text-slate-400 leading-relaxed font-sans">{cat.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Core Safety & Educational Directive */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <div className="p-2.5 rounded bg-[#0D1117] border border-slate-700 text-blue-400 shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xs font-bold text-white uppercase font-mono">
              Transparent, Evidence-Based Decision Support
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              ScamShield provides probabilistic risk assessments, behavioral deception detection, and evidence extraction for educational awareness. Always independently verify critical requests through official, verified channels.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
