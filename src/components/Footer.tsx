import React from 'react';
import { Shield, PhoneCall, AlertCircle } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-[#0B0E14] text-slate-400 text-xs select-none">
      {/* Upper Data Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Purpose */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
                S
              </div>
              <span className="font-bold text-white text-sm uppercase tracking-wider">
                Scam<span className="text-blue-400">Shield</span> <span className="font-mono text-slate-500 font-normal">/ TELEMETRY</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md font-sans">
              AI-powered educational scam analysis and cybersecurity awareness platform. ScamShield assists users in recognizing social engineering vectors, deceptive URL structures, and high-urgency credential harvesting patterns.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono uppercase tracking-wider">
              <span>B.Tech CSE Capstone Portfolio</span>
              <span>•</span>
              <span>Production AI & Heuristic Ensemble</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-3 bg-blue-500 rounded-sm"></div>
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-300">
                Inspection Modules
              </h4>
            </div>
            <ul className="space-y-1.5 font-mono text-[11px]">
              <li>
                <button
                  onClick={() => setActiveTab('analyze-text')}
                  className="hover:text-blue-400 text-slate-400 transition uppercase tracking-wider"
                >
                  &gt; Message Intelligence Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('check-url')}
                  className="hover:text-blue-400 text-slate-400 transition uppercase tracking-wider"
                >
                  &gt; Website URL Inspector
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('screenshot')}
                  className="hover:text-blue-400 text-slate-400 transition uppercase tracking-wider"
                >
                  &gt; Vision OCR Engine
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="hover:text-blue-400 text-slate-400 transition uppercase tracking-wider"
                >
                  &gt; Telemetry Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Emergency Cyber Helplines */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-3 bg-rose-500 rounded-sm"></div>
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-300">
                Official Helplines
              </h4>
            </div>
            <div className="space-y-2 text-[10px] font-mono text-slate-400">
              <div className="p-2.5 rounded bg-[#161B22] border border-slate-800">
                <div className="font-semibold text-slate-200">National Cybercrime Portal (IN)</div>
                <div>Dial: <strong className="text-rose-400">1930</strong> (Toll-Free) or cybercrime.gov.in</div>
              </div>
              <div className="p-2.5 rounded bg-[#161B22] border border-slate-800">
                <div className="font-semibold text-slate-200">IC3 / FBI Cyber Division (US)</div>
                <div>File complaints at <span className="text-blue-400">ic3.gov</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="h-10 bg-[#090D13] border-t border-slate-800 px-6 flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
        <div>Threat Signature: 0x82f..910c | Patterns: 12,482</div>
        <div className="flex gap-4">
          <span>Session: Active</span>
          <span className="text-blue-500">System Healthy</span>
        </div>
      </div>
    </footer>
  );
};
