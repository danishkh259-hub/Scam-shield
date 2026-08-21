import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { analyzeUrlApi } from '../services/api';
import { AnalysisResultView } from '../components/AnalysisResultView';
import {
  Globe,
  RotateCcw,
  AlertCircle,
  Zap,
  Info,
  Play,
} from 'lucide-react';

const URL_PRESETS = [
  {
    label: 'Select a sample website URL...',
    url: '',
  },
  {
    label: '🚨 Fake Netflix Billing (HTTP + High-Risk .XYZ)',
    url: 'http://netflix-billing-update-account.xyz/login.php',
  },
  {
    label: '🚨 Raw Numeric IP Phishing Gate',
    url: 'http://192.168.1.100/secure-login/paypal-update.php',
  },
  {
    label: '🚨 State Bank KYC Typosquatted Domain (.TOP)',
    url: 'https://sbi-secure-kyc.top/verify-account',
  },
  {
    label: '⚠️ Deep Subdomain Stacking Chain',
    url: 'https://login.auth.security.verification.sbi.com.badportal.click/token',
  },
  {
    label: '✅ Official Google Security (Legitimate HTTPS)',
    url: 'https://myaccount.google.com/security',
  },
  {
    label: '✅ Official GitHub Repository (Verified Root Domain)',
    url: 'https://github.com/danishkh259/scamshield',
  },
];

export const UrlAnalyzerPage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a website URL to inspect.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const data = await analyzeUrlApi(url.trim());
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to inspect URL. Please verify syntax.');
    } finally {
      setLoading(false);
    }
  };

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = URL_PRESETS.find(p => p.label === e.target.value);
    if (selected && selected.url) {
      setUrl(selected.url);
      setError('');
      setResult(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
              Website Safety & URL Inspector
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Analyze suspicious links without visiting hazardous destination pages. Inspect protocol encryption, lookalike domain typosquatting, raw IP hostnames, and anomalous TLDs.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
          <span>MODULE: URL_PARSER</span>
          <span className="text-slate-700">|</span>
          <span>STATIC_SANDBOX</span>
        </div>
      </div>

      {/* Input Form Panel */}
      <form onSubmit={handleAnalyze} className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-5 shadow-sm">
        {/* Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded bg-[#0D1117] border border-slate-800">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            Quick Benchmark Test URLs:
          </label>
          <select
            onChange={handlePresetChange}
            className="text-xs font-mono bg-[#161B22] text-slate-200 rounded px-3 py-1.5 border border-slate-700 focus:outline-none focus:border-blue-500 transition max-w-md"
          >
            {URL_PRESETS.map((preset, idx) => (
              <option key={idx} value={preset.label}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        {/* URL Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Destination Website Address / URL:
            </label>
            <span className="text-[10px] font-mono text-slate-500">FORMAT: FQDN / URI</span>
          </div>
          <div className="relative">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com or http://lookalike-domain.xyz"
              className="w-full pl-10 pr-3.5 py-3 text-xs sm:text-sm bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 font-mono transition"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 rounded bg-red-950/40 border border-red-800/60 text-xs font-mono text-red-300 flex items-start gap-2">
            <span className="font-bold">ERROR:</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 uppercase">
            <Info className="w-3.5 h-3.5 text-blue-400" />
            <span>Safe static analysis • Server does not execute remote malware or client payloads</span>
          </div>

          <div className="flex items-center gap-2">
            {url && (
              <button
                type="button"
                onClick={() => {
                  setUrl('');
                  setResult(null);
                  setError('');
                }}
                className="px-3 py-2 rounded text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white bg-[#0D1117] hover:bg-slate-800 border border-slate-700 transition"
              >
                Clear
              </button>
            )}

            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="px-5 py-2.5 rounded font-semibold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white transition flex items-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Inspecting URL Syntax...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Inspect Target URL</span>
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
            setUrl('');
          }}
        />
      )}
    </div>
  );
};
