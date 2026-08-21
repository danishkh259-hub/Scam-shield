import React, { useState, useEffect } from 'react';
import { AnalysisResult } from '../types';
import { analyzeTextApi } from '../services/api';
import { AnalysisResultView } from '../components/AnalysisResultView';
import {
  MessageSquareWarning,
  RotateCcw,
  Zap,
  Info,
  Terminal,
  Play,
  Layers,
} from 'lucide-react';

interface TextAnalyzerPageProps {
  initialText?: string;
  initialType?: string;
}

const PRESET_EXAMPLES = [
  {
    label: 'Select a real-world scam sample...',
    type: 'SMS',
    text: '',
  },
  {
    label: 'Bank KYC Deactivation SMS (Critical Phishing)',
    type: 'SMS',
    text: 'URGENT: Your State Bank account 4821 has been blocked due to KYC non-compliance. Update KYC now at https://sbi-secure-kyc.top/verify to avoid permanent suspension within 2 hours.',
  },
  {
    label: 'USDT Remote Job Task Offer (Job Scam)',
    type: 'Job Offer',
    text: 'Dear Danish, We reviewed your LinkedIn profile and selected you for Remote Data Entry Officer ($45/hour). No interview needed. Deposit $150 onboarding materials fee via USDT to start today.',
  },
  {
    label: '$50,000 Lottery / Lucky Draw Award (Prize Fraud)',
    type: 'Social Media',
    text: 'Congratulations! You have won a $50,000 cash prize in our international lucky draw. Pay $99 registration tax immediately to release your payout.',
  },
  {
    label: 'Netflix Billing Payment Hold (Subscription Phishing)',
    type: 'Email',
    text: 'Your Netflix subscription payment failed. Your account will be closed in 12 hours. Update billing credentials at http://netflix-billing-update-account.xyz/login.php',
  },
  {
    label: 'Urgent OTP Sharing Request (2FA Theft)',
    type: 'Banking/Financial',
    text: 'Bank Fraud Alert: An unauthorized transaction of $450 was detected. Please share the 6-digit OTP code sent to your mobile immediately to cancel this charge.',
  },
  {
    label: 'Authentic Project Status Email (Clean Benchmark)',
    type: 'Email',
    text: 'Hi team, please find attached the quarterly project review slides for tomorrow’s morning sync at 10 AM. Let me know if any updates are required before the presentation.',
  },
];

export const TextAnalyzerPage: React.FC<TextAnalyzerPageProps> = ({
  initialText = '',
  initialType = 'SMS',
}) => {
  const [text, setText] = useState(initialText);
  const [type, setType] = useState(initialType);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    if (initialText) {
      setText(initialText);
      setType(initialType || 'SMS');
    }
  }, [initialText, initialType]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please enter or paste suspicious message text to analyze.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const data = await analyzeTextApi(text, type);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to complete analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = PRESET_EXAMPLES.find(p => p.label === e.target.value);
    if (selected && selected.text) {
      setText(selected.text);
      setType(selected.type);
      setError('');
      setResult(null);
    }
  };

  const handleReset = () => {
    setText('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
              Message Intelligence & Payload Analyzer
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Inspect suspicious SMS, job offers, emails, and chat messages against urgency coercion, credential harvesters, and deceptive psychological vectors.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
          <span>MODULE: TEXT_INSPECTOR</span>
          <span className="text-slate-700">|</span>
          <span>ENGINE: MULTI_MODAL</span>
        </div>
      </div>

      {/* Input Form Panel */}
      <form onSubmit={handleAnalyze} className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-5 shadow-sm">
        {/* Preset selector bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded bg-[#0D1117] border border-slate-800">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            Quick Benchmark Presets:
          </label>
          <select
            onChange={handlePresetChange}
            className="text-xs font-mono bg-[#161B22] text-slate-200 rounded px-3 py-1.5 border border-slate-700 focus:outline-none focus:border-blue-500 transition max-w-md"
          >
            {PRESET_EXAMPLES.map((preset, idx) => (
              <option key={idx} value={preset.label}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        {/* Message Type Selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Payload Vector / Medium:
            </label>
            <span className="text-[10px] font-mono text-slate-500">SELECTED: {type}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 font-mono">
            {[
              'SMS',
              'Email',
              'Social Media',
              'Job Offer',
              'Banking/Financial',
              'Marketplace',
              'Other',
            ].map((medium) => (
              <button
                type="button"
                key={medium}
                onClick={() => setType(medium)}
                className={`py-1.5 px-2 rounded text-xs uppercase tracking-wider border transition text-center truncate ${
                  type === medium
                    ? 'bg-blue-950/80 text-blue-300 border-blue-600 font-bold'
                    : 'bg-[#0D1117] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {medium}
              </button>
            ))}
          </div>
        </div>

        {/* Message Text Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Input Payload Text:
            </label>
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <span className="px-1.5 py-0.5 rounded bg-[#0D1117] border border-slate-800">
                Chars: {text.length}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#0D1117] border border-slate-800">
                Type: {type}
              </span>
            </div>
          </div>

          <div className="relative">
            <textarea
              required
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste suspicious message text here... (e.g. 'URGENT: Your bank account has been blocked. Update KYC at https://... within 2 hours')"
              className="w-full p-4 text-xs sm:text-sm bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 font-mono leading-relaxed transition resize-y"
            />
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="p-3 rounded bg-red-950/40 border border-red-800/60 text-xs font-mono text-red-300 flex items-start gap-2">
            <span className="font-bold">ERROR:</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 uppercase">
            <Info className="w-3.5 h-3.5 text-blue-400" />
            <span>Isolated sandboxed evaluation • No sensitive data persisted</span>
          </div>

          <div className="flex items-center gap-2">
            {text && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 rounded text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white bg-[#0D1117] hover:bg-slate-800 border border-slate-700 transition"
              >
                Clear
              </button>
            )}

            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="px-5 py-2.5 rounded font-semibold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white transition flex items-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Analyzing Payload...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute Threat Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Result Display */}
      {result && (
        <AnalysisResultView
          result={result}
          onReset={() => {
            setResult(null);
            setText('');
          }}
        />
      )}
    </div>
  );
};
