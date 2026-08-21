import React from 'react';
import { RiskLevel, ScamCategory } from '../types';
import { ShieldAlert, ShieldCheck, Shield, AlertTriangle } from 'lucide-react';

interface RiskMeterProps {
  score: number;
  level: RiskLevel;
  confidence?: number;
  category?: ScamCategory;
  engineUsed?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskMeter: React.FC<RiskMeterProps> = ({
  score,
  level,
  confidence = 0.94,
  category,
  engineUsed,
  size = 'md',
}) => {
  // Determine color scheme based on risk
  const getTheme = () => {
    switch (level) {
      case 'CRITICAL':
        return {
          stroke: '#EF4444',
          textColor: 'text-red-500',
          badgeBg: 'bg-red-950/30 text-red-400 border-red-500/30',
          label: 'CRITICAL HAZARD',
          icon: ShieldAlert,
        };
      case 'HIGH':
        return {
          stroke: '#F97316',
          textColor: 'text-orange-500',
          badgeBg: 'bg-orange-950/30 text-orange-400 border-orange-500/30',
          label: 'HIGH RISK ALERT',
          icon: ShieldAlert,
        };
      case 'MEDIUM':
        return {
          stroke: '#F59E0B',
          textColor: 'text-amber-500',
          badgeBg: 'bg-amber-950/30 text-amber-400 border-amber-500/30',
          label: 'SUSPICIOUS / ELEVATED',
          icon: AlertTriangle,
        };
      case 'LOW':
      default:
        return {
          stroke: '#10B981',
          textColor: 'text-emerald-400',
          badgeBg: 'bg-emerald-950/30 text-emerald-400 border-emerald-500/30',
          label: 'BENIGN / LOW HAZARD',
          icon: ShieldCheck,
        };
    }
  };

  const theme = getTheme();
  const Icon = theme.icon;

  // SVG Gauge calculations
  const radius = size === 'lg' ? 44 : size === 'sm' ? 32 : 40;
  const strokeWidth = size === 'lg' ? 8 : size === 'sm' ? 6 : 7;
  const circumference = 2 * Math.PI * radius;
  // Clamped score 0-100
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;
  const svgDimensions = (radius + strokeWidth) * 2;

  return (
    <div className="flex flex-col items-center justify-center text-center select-none">
      <h3 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">
        Combined Risk Assessment
      </h3>

      {/* Circular Gauge */}
      <div className="relative flex items-center justify-center mb-2">
        <svg
          width={svgDimensions}
          height={svgDimensions}
          className="transform -rotate-90"
        >
          {/* Background track */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke="#262C36"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress arc */}
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            stroke={theme.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center score readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-mono font-bold leading-none ${theme.textColor} ${
            size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-xl' : 'text-2xl'
          }`}>
            {normalizedScore}
          </span>
          <span className="text-[9px] font-mono text-slate-500 uppercase mt-0.5">
            Severity
          </span>
        </div>
      </div>

      {/* Risk Badge / Label */}
      <div className={`font-bold font-mono text-sm tracking-wider uppercase ${theme.textColor}`}>
        {theme.label}
      </div>

      {category && (
        <span className="inline-block mt-1 text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-[#0D1117] px-2 py-0.5 rounded border border-slate-800">
          TYPE: {category.replace('_', ' ')}
        </span>
      )}

      {/* Confidence & Engine Indicator */}
      <p className="mt-2 text-[11px] font-mono text-slate-500 px-2 leading-relaxed max-w-xs">
        Confidence: <strong className="text-slate-300">{(confidence > 1 ? confidence / 100 : confidence).toFixed(2)}</strong>.
        {normalizedScore >= 60 ? ' Signals correlate with known threat taxonomies.' : ' No urgent threat patterns triggered.'}
      </p>

      {engineUsed && (
        <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span>ENGINE: {engineUsed === 'GEMINI_AI' ? 'GEMINI_FLASH_AI' : engineUsed === 'HYBRID' ? 'HYBRID_ENSEMBLE' : 'HEURISTIC_RULES'}</span>
        </div>
      )}
    </div>
  );
};
