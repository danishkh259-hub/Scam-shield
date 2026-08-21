import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { RiskMeter } from './RiskMeter';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Download,
  Copy,
  Check,
  Globe,
  FileText,
  Lock,
  Unlock,
  Info,
  Terminal,
} from 'lucide-react';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  onReset?: () => void;
}

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);
  const [showExtractedText, setShowExtractedText] = useState(true);
  const [showRawJson, setShowRawJson] = useState(false);

  const copyReport = () => {
    const textReport = `--- SCAMSHIELD RISK REPORT ---
Risk Score: ${result.riskScore}/100 (${result.riskLevel})
Category: ${result.category}
Confidence: ${Math.round(result.confidence * 100)}%
Analysis Engine: ${result.engineUsed}

Summary:
${result.summary}

Flagged Warning Signs:
${result.indicators.map((i) => `• [${i.severity}] ${i.name}: ${i.explanation} (Evidence: ${i.evidence || 'N/A'})`).join('\n')}

Recommended Safe Actions:
${result.recommendedActions.map((a) => `✓ ${a}`).join('\n')}

Verification Checklist:
${result.questionsToVerify?.map((q) => `? ${q}`).join('\n') || ''}
--------------------------------`;

    navigator.clipboard.writeText(textReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full space-y-6 animate-fadeIn">
      {/* Top Banner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Risk Gauge Panel */}
        <div className="lg:col-span-5 bg-[#161B22] border border-slate-800 rounded-lg p-6 flex flex-col items-center justify-center relative shadow-sm">
          <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
            MODULE: RISK_INDEX
          </div>
          <div className="absolute top-3 right-3 text-[10px] font-mono text-slate-500 uppercase">
            ID: {result.id?.slice(0, 8) || 'TELEMETRY'}
          </div>
          <div className="my-2">
            <RiskMeter
              score={result.riskScore}
              level={result.riskLevel}
              confidence={result.confidence}
              category={result.category}
              engineUsed={result.engineUsed}
              size="lg"
            />
          </div>
        </div>

        {/* Right: Threat Abstract & Target Inspector */}
        <div className="lg:col-span-7 bg-[#161B22] border border-slate-800 rounded-lg p-6 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                  Threat Abstract & Executive Brief
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {result.analysisTimestamp
                  ? new Date(result.analysisTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                  : 'LIVE'}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {result.summary}
            </p>

            {/* Target URL breakdown if present */}
            {result.targetMetadata?.urlDetails && (
              <div className="p-3 bg-[#0D1117] border border-slate-800 rounded flex flex-wrap items-center gap-3 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-blue-300 font-semibold">{result.targetMetadata.urlDetails.domain}</span>
                </div>
                <div className="flex items-center gap-1">
                  {result.targetMetadata.urlDetails.isHttps ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
                      <Lock className="w-3 h-3" /> HTTPS
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-rose-400 font-medium text-[11px]">
                      <Unlock className="w-3 h-3" /> Insecure HTTP
                    </span>
                  )}
                </div>
                {result.targetMetadata.urlDetails.hasSuspiciousTld && (
                  <span className="px-1.5 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px]">
                    High-Risk TLD
                  </span>
                )}
                {result.targetMetadata.urlDetails.isIpAddress && (
                  <span className="px-1.5 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-800 text-[10px]">
                    Raw IP Host
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={copyReport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0D1117] border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-blue-400" />}
              <span>{copied ? 'Copied' : 'Copy Brief'}</span>
            </button>

            {onReset && (
              <button
                onClick={onReset}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono uppercase tracking-wider font-semibold transition"
              >
                Scan Another
              </button>
            )}

            <button
              onClick={() => setShowRawJson(!showRawJson)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0D1117] border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition ml-auto"
            >
              <Terminal className="w-3.5 h-3.5 text-slate-400" />
              <span>{showRawJson ? 'Hide Raw' : 'Raw Telemetry'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Raw Telemetry JSON Accordion */}
      {showRawJson && (
        <div className="p-4 bg-[#0D1117] border border-slate-800 rounded-lg space-y-2 animate-fadeIn font-mono">
          <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase tracking-wider">
            <span>Raw System Payload JSON</span>
            <span>Schema: v4.2.0</span>
          </div>
          <pre className="p-3 rounded bg-[#070A0F] border border-slate-900 text-[11px] text-emerald-400 overflow-x-auto max-h-72">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      {/* Extracted OCR Text (if screenshot) */}
      {result.extractedText && (
        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Vision OCR Payload Extraction</span>
            </div>
            <button
              onClick={() => setShowExtractedText(!showExtractedText)}
              className="text-xs text-blue-400 hover:text-blue-300 font-mono transition"
            >
              {showExtractedText ? 'Collapse' : 'Expand Text'}
            </button>
          </div>
          {showExtractedText && (
            <div className="p-3 rounded bg-[#0D1117] border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap max-h-40 overflow-y-auto">
              {result.extractedText}
            </div>
          )}
        </div>
      )}

      {/* Warning Signs & Evidence Data Grid */}
      <div className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-red-500 rounded-sm"></div>
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
              Detected Deception Signals & Risk Indicators ({result.indicators.length})
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500">
            CONFIDENCE WEIGHTED
          </span>
        </div>

        {result.indicators.length === 0 ? (
          <div className="p-6 rounded bg-[#0D1117] border border-slate-800 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="text-xs font-mono text-slate-300">
              No known fraudulent indicators or deceptive patterns detected in this payload.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.indicators.map((ind, idx) => {
              const isHigh = ind.severity === 'HIGH' || ind.severity === 'CRITICAL';
              const isMedium = ind.severity === 'MEDIUM';

              const cardBorder = isHigh
                ? 'border-l-4 border-l-red-500 bg-red-950/20'
                : isMedium
                ? 'border-l-4 border-l-amber-500 bg-amber-950/20'
                : 'border-l-4 border-l-blue-500 bg-blue-950/20';

              const numColor = isHigh
                ? 'text-red-400'
                : isMedium
                ? 'text-amber-400'
                : 'text-blue-400';

              const badgeColor = isHigh
                ? 'text-red-400 border-red-900 bg-red-950/60'
                : isMedium
                ? 'text-amber-400 border-amber-900 bg-amber-950/60'
                : 'text-blue-400 border-blue-900 bg-blue-950/60';

              return (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3.5 rounded-r border-y border-r border-slate-800/80 ${cardBorder} transition`}
                >
                  <span className={`text-xs font-mono font-bold shrink-0 mt-0.5 ${numColor}`}>
                    {String(idx + 1).padStart(2, '0')}.
                  </span>

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider truncate">
                        {ind.name}
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${badgeColor}`}>
                        {ind.severity}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {ind.explanation}
                    </p>

                    {ind.evidence && (
                      <div className="mt-2 p-2 rounded bg-[#0D1117] border border-slate-800 text-[11px] font-mono text-slate-400 break-all">
                        <span className="text-slate-500 uppercase text-[9px] block">Observed Evidence:</span>
                        <span className="text-amber-300 font-semibold">"{ind.evidence}"</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Action Protocols & Safeguards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Recommended Actions */}
        <div className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
            <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
              Action Protocols & Safe Next Steps
            </h3>
          </div>

          <div className="space-y-2.5">
            {result.recommendedActions.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs text-slate-300 font-sans">
                <div className="w-5 h-5 rounded-full border border-blue-500/80 flex items-center justify-center text-blue-400 text-[10px] font-mono font-bold shrink-0 mt-0.5 bg-blue-950/30">
                  {idx + 1}
                </div>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Checklist */}
        {result.questionsToVerify && result.questionsToVerify.length > 0 && (
          <div className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
              <div className="w-2 h-4 bg-amber-500 rounded-sm"></div>
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                Threat Verification Checklist
              </h3>
            </div>

            <div className="space-y-2.5">
              {result.questionsToVerify.map((question, qIdx) => (
                <div key={qIdx} className="flex items-start gap-3 text-xs text-slate-300 font-sans">
                  <div className="w-5 h-5 rounded-full border border-amber-500/80 flex items-center justify-center text-amber-400 text-[10px] font-mono font-bold shrink-0 mt-0.5 bg-amber-950/30">
                    ?
                  </div>
                  <span className="leading-relaxed">{question}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer Banner */}
      <div className="p-4 rounded-lg bg-[#0D1117] border border-slate-800 flex items-start gap-3 text-xs text-slate-400 leading-relaxed font-mono">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-300">Educational Decision-Support Notice:</strong> ScamShield evaluates suspicious content by analyzing observable linguistic, structural, and behavioral threat patterns. It does not provide an absolute legal guarantee. When in doubt, verify via official customer support channels.
        </div>
      </div>
    </div>
  );
};
