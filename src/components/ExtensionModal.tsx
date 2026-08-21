import React, { useState } from 'react';
import { X, Chrome, ShieldAlert, Zap } from 'lucide-react';
import { analyzeTextApi } from '../services/api';
import { AnalysisResult } from '../types';

interface ExtensionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExtensionModal: React.FC<ExtensionModalProps> = ({ isOpen, onClose }) => {
  const [sampleText, setSampleText] = useState('URGENT: Click here to verify your PayPal account within 24 hours or face permanent suspension: http://paypal-verify-user.top');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  if (!isOpen) return null;

  const handleSimulateScan = async () => {
    setAnalyzing(true);
    try {
      const res = await analyzeTextApi(sampleText, 'Browser Highlight', false);
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-xl p-6 rounded-lg bg-[#161B22] border border-slate-800 shadow-2xl text-white space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded text-slate-400 hover:text-white hover:bg-[#0D1117] transition border border-transparent hover:border-slate-700"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h2 className="text-sm font-bold tracking-widest uppercase font-mono text-white">
              CLIENT_EXTENSION_TELEMETRY_SANDBOX
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans">
            Interactive sandbox demonstrating real-time contextual right-click highlight inspection.
          </p>
        </div>

        {/* Browser Mockup Window */}
        <div className="rounded border border-slate-800 bg-[#0D1117] overflow-hidden shadow-inner">
          {/* Window bar */}
          <div className="px-3 py-1.5 bg-[#161B22] border-b border-slate-800 flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block"></span>
            </div>
            <div className="flex-1 mx-2 px-2 py-0.5 rounded bg-[#0D1117] text-[10px] font-mono text-slate-400 border border-slate-800 truncate">
              https://webmail-client.example.com/inbox/thread-8492
            </div>
          </div>

          {/* Webpage Content */}
          <div className="p-3.5 space-y-2.5">
            <div className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
              HIGHLIGHTED DOM SELECTION:
            </div>
            <div className="p-2.5 rounded bg-[#161B22] border border-blue-900/50 text-xs font-mono text-blue-300">
              "{sampleText}"
            </div>

            {/* Context Menu Simulation */}
            <div className="p-2 rounded bg-[#161B22] border border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-200 font-mono">
                <ShieldAlert className="w-3.5 h-3.5 text-blue-400" />
                <span>INSPECT_SELECTION_WITH_SCAMSHIELD()</span>
              </div>
              <button
                onClick={handleSimulateScan}
                disabled={analyzing}
                className="px-2.5 py-1 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-blue-600 hover:bg-blue-500 text-white transition flex items-center gap-1"
              >
                {analyzing ? (
                  <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Zap className="w-3 h-3" />
                    <span>TRIGGER SCAN</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Extension Popup Result */}
        {result && (
          <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 space-y-2.5 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono border ${
                  result.riskLevel === 'CRITICAL' || result.riskLevel === 'HIGH'
                    ? 'bg-red-950 text-red-300 border-red-800'
                    : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                }`}>
                  {result.riskLevel} RISK ({result.riskScore}/100)
                </span>
                <span className="text-[10px] font-mono text-slate-400">{result.category}</span>
              </div>
              <span className="text-[10px] text-blue-400 font-mono">LIVE_INTERCEPT_HUD</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {result.summary}
            </p>

            <div className="space-y-1">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                FLAGGED DECEPTION HEURISTICS:
              </span>
              {result.indicators.slice(0, 2).map((ind, idx) => (
                <div key={idx} className="text-xs text-red-300 flex items-start gap-1.5 font-sans">
                  <span className="font-mono text-red-400">⚠</span>
                  <span><strong>{ind.name}:</strong> {ind.explanation}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-3 rounded bg-[#0D1117] border border-slate-800 text-xs text-slate-400 leading-relaxed font-sans">
          <strong className="text-slate-300 font-mono uppercase text-[10px] block mb-0.5">Architecture Note:</strong> The ScamShield extension sends selected text payloads securely via TLS to the <code className="text-blue-400 font-mono">/api/analyze/text</code> endpoint, instantly presenting inline risk indicators without tracking user navigation.
        </div>
      </div>
    </div>
  );
};
