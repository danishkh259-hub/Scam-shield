import React from 'react';
import { ScanItem } from '../types';
import { AnalysisResultView } from './AnalysisResultView';
import { X, Shield } from 'lucide-react';

interface ScanDetailModalProps {
  scan: ScanItem | null;
  onClose: () => void;
}

export const ScanDetailModal: React.FC<ScanDetailModalProps> = ({ scan, onClose }) => {
  if (!scan) return null;

  // Convert ScanItem into AnalysisResult format for reusable rendering
  const analysisResult = {
    riskScore: scan.riskScore,
    riskLevel: scan.riskLevel,
    confidence: scan.confidence,
    category: scan.category,
    summary: scan.summary,
    indicators: scan.indicators,
    recommendedActions: scan.recommendedActions,
    questionsToVerify: scan.questionsToVerify || [
      'Did you initiate this conversation yourself through verified official numbers?',
      'Is the sender demanding immediate action or payment through non-standard channels?',
    ],
    engineUsed: 'HYBRID' as const,
    analysisTimestamp: scan.createdAt,
    targetMetadata: {
      type: scan.type.toUpperCase(),
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn font-sans">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-5 rounded-lg bg-[#161B22] border border-slate-800 shadow-2xl text-white space-y-5">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h2 className="text-sm font-bold uppercase tracking-widest font-mono text-white">
              FORENSIC_INVESTIGATION_DOSSIER // {scan.id}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-[#0D1117] transition border border-transparent hover:border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Snippet Review */}
        <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
            EXAMINED_PAYLOAD_SNIPPET ({scan.type.toUpperCase()}):
          </span>
          <div className="text-xs font-mono text-blue-300 break-words leading-relaxed">
            "{scan.inputSnippet}"
          </div>
        </div>

        {/* Render Full Result View */}
        <AnalysisResultView result={analysisResult} />
      </div>
    </div>
  );
};
