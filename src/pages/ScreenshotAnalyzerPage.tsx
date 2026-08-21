import React, { useState, useRef } from 'react';
import { AnalysisResult } from '../types';
import { analyzeImageApi } from '../services/api';
import { AnalysisResultView } from '../components/AnalysisResultView';
import {
  Image as ImageIcon,
  UploadCloud,
  FileText,
  RotateCcw,
  AlertCircle,
  CheckCircle,
  Zap,
  Info,
  Play,
} from 'lucide-react';

export const ScreenshotAnalyzerPage: React.FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState('image/png');
  const [extractedText, setExtractedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzingStep, setAnalyzingStep] = useState<'IDLE' | 'OCR' | 'ANALYZING' | 'DONE'>('IDLE');
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file) return;

    // Validate type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid image file (PNG, JPG, JPEG, or WebP).');
      return;
    }

    // Validate size (max 8MB)
    if (file.size > 8 * 1024 * 1024) {
      setError('File size exceeds the 8MB maximum limit.');
      return;
    }

    setError('');
    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setExtractedText('');
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const loadSampleScreenshot = (sampleType: 'bank' | 'job' | 'lottery') => {
    let canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#0B0E14';
    ctx.fillRect(0, 0, 600, 360);

    // Header bar
    ctx.fillStyle = '#161B22';
    ctx.fillRect(0, 0, 600, 60);

    ctx.fillStyle = '#60A5FA';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('INCOMING TELEMETRY CAPTURE • THREAT_ID: 9942', 24, 38);

    // Chat bubble
    ctx.fillStyle = '#161B22';
    ctx.roundRect ? ctx.roundRect(24, 80, 552, 240, 8) : ctx.fillRect(24, 80, 552, 240);
    ctx.fill();

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '14px monospace';

    if (sampleType === 'bank') {
      ctx.fillText('FROM: +1 (800) 555-0199 [ALERT]', 44, 120);
      ctx.fillStyle = '#F87171';
      ctx.fillText('URGENT: Your Bank Account has been suspended!', 44, 160);
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('Unauthorized withdrawal attempted.', 44, 195);
      ctx.fillText('Click to verify KYC immediately within 1 hour:', 44, 230);
      ctx.fillStyle = '#60A5FA';
      ctx.fillText('http://bank-security-kyc.top/verify?id=4921', 44, 265);
    } else if (sampleType === 'job') {
      ctx.fillText('FROM: Global HR Talent (Telegram/WhatsApp)', 44, 120);
      ctx.fillStyle = '#FB923C';
      ctx.fillText('Congratulations! Selected for Remote Typing Job.', 44, 160);
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('Salary: $450/day. No interview needed.', 44, 195);
      ctx.fillText('Deposit $100 onboarding materials fee via USDT:', 44, 230);
      ctx.fillStyle = '#60A5FA';
      ctx.fillText('Wallet: 0x71C...392B (Send screenshot after paying)', 44, 265);
    } else {
      ctx.fillText('FROM: International Winner Sweepstakes', 44, 120);
      ctx.fillStyle = '#FACC15';
      ctx.fillText('YOU WON $50,000 CASH PRIZE in Annual Draw!', 44, 160);
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('Ticket #849201 matched grand jackpot.', 44, 195);
      ctx.fillText('Pay $120 processing fee to release fund transfer.', 44, 230);
      ctx.fillStyle = '#60A5FA';
      ctx.fillText('Contact Agent at: claim-prize-reward.xyz', 44, 265);
    }

    const dataUrl = canvas.toDataURL('image/png');
    setImagePreview(dataUrl);
    setMimeType('image/png');
    setExtractedText('');
    setResult(null);
    setError('');
  };

  const handleStartOcrAndAnalyze = async () => {
    if (!imagePreview) return;

    setError('');
    setLoading(true);
    setAnalyzingStep('OCR');

    try {
      // Analyze with Vision AI + OCR
      const data = await analyzeImageApi(imagePreview, mimeType);
      if (data.extractedText) {
        setExtractedText(data.extractedText);
      }
      setAnalyzingStep('DONE');
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Image processing failed. Try copying text into the Text Analyzer.');
      setAnalyzingStep('IDLE');
    } finally {
      setLoading(false);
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
              Screenshot & Visual OCR Threat Inspector
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Upload captures of suspicious SMS threads, job contracts, or banking chats. System extracts raw text via Vision OCR and cross-references deceptive patterns.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
          <span>MODULE: MULTIMODAL_VISION</span>
          <span className="text-slate-700">|</span>
          <span>OCR_ENGINE</span>
        </div>
      </div>

      {/* Main Upload / Sandbox Box */}
      <div className="bg-[#161B22] border border-slate-800 rounded-lg p-6 space-y-5 shadow-sm">
        {/* Sample Generator Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded bg-[#0D1117] border border-slate-800">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            Synthetic Benchmark Samples:
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => loadSampleScreenshot('bank')}
              className="px-2.5 py-1 rounded bg-[#161B22] hover:bg-red-950/60 hover:text-red-300 text-slate-300 border border-slate-700 transition"
            >
              Fake Bank SMS
            </button>
            <button
              type="button"
              onClick={() => loadSampleScreenshot('job')}
              className="px-2.5 py-1 rounded bg-[#161B22] hover:bg-orange-950/60 hover:text-orange-300 text-slate-300 border border-slate-700 transition"
            >
              USDT Job Chat
            </button>
            <button
              type="button"
              onClick={() => loadSampleScreenshot('lottery')}
              className="px-2.5 py-1 rounded bg-[#161B22] hover:bg-yellow-950/60 hover:text-yellow-300 text-slate-300 border border-slate-700 transition"
            >
              $50K Lottery
            </button>
          </div>
        </div>

        {/* Drag & Drop Zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[220px] ${
            imagePreview
              ? 'border-blue-500/60 bg-[#0D1117]'
              : 'border-slate-700 hover:border-blue-500/50 bg-[#0D1117] hover:bg-slate-900/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />

          {imagePreview ? (
            <div className="space-y-4 w-full flex flex-col items-center">
              <div className="max-h-64 overflow-hidden rounded border border-slate-800 shadow-md bg-[#070A0F]">
                <img
                  src={imagePreview}
                  alt="Screenshot Preview"
                  className="max-h-64 object-contain mx-auto"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Screenshot Ready for Multimodal Analysis</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                Click or drag another image to replace target
              </span>
            </div>
          ) : (
            <div className="space-y-3 font-mono">
              <div className="w-12 h-12 rounded bg-[#161B22] border border-slate-700 text-blue-400 flex items-center justify-center mx-auto">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Click to select screenshot or drag image here
                </span>
                <p className="text-[11px] text-slate-500 mt-1 font-sans">
                  Supported: PNG, JPG, JPEG, and WebP (Max 8MB payload)
                </p>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 rounded bg-red-950/40 border border-red-800/60 text-xs font-mono text-red-300 flex items-start gap-2">
            <span className="font-bold">ERROR:</span>
            <span>{error}</span>
          </div>
        )}

        {/* Action Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <span className="text-[10px] font-mono text-slate-500 uppercase">
            In-memory stream processing • Zero data retention on disk
          </span>

          <div className="flex items-center gap-2">
            {imagePreview && (
              <button
                type="button"
                onClick={() => {
                  setImagePreview(null);
                  setExtractedText('');
                  setResult(null);
                  setError('');
                }}
                className="px-3 py-2 rounded text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white bg-[#0D1117] hover:bg-slate-800 border border-slate-700 transition"
              >
                Clear
              </button>
            )}

            <button
              onClick={handleStartOcrAndAnalyze}
              disabled={loading || !imagePreview}
              className="px-5 py-2.5 rounded font-semibold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white transition flex items-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Extracting OCR & Reasoning...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute Multimodal Scan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Extracted Text Review Card */}
      {extractedText && (
        <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-2 animate-fadeIn font-mono">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Extracted OCR Payload Text</span>
          </div>
          <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 text-xs text-slate-200 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
            {extractedText}
          </div>
        </div>
      )}

      {/* Result Display */}
      {result && (
        <AnalysisResultView
          result={result}
          onReset={() => {
            setImagePreview(null);
            setExtractedText('');
            setResult(null);
          }}
        />
      )}
    </div>
  );
};
