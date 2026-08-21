import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Lock, Mail, User, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, register, loginAsDemoAnalyst, loginAsAdmin } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        if (!name.trim()) throw new Error('Please enter your full name');
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAnalyst = async () => {
    setLoading(true);
    setError('');
    try {
      await loginAsDemoAnalyst();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAdmin = async () => {
    setLoading(true);
    setError('');
    try {
      await loginAsAdmin();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Admin login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-md p-6 rounded-lg bg-[#161B22] border border-slate-800 shadow-2xl text-white space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded text-slate-400 hover:text-white hover:bg-[#0D1117] transition border border-transparent hover:border-slate-700"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h2 className="text-sm font-bold tracking-widest uppercase font-mono text-white">
              {isRegister ? 'INITIALIZE_ANALYST_PROFILE' : 'ANALYST_AUTHENTICATION'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans">
            {isRegister
              ? 'Provision a persistent analyst account to track triage history and threat telemetry.'
              : 'Authenticate identity to access your private scan telemetry and custom rules.'}
          </p>
        </div>

        {/* 1-Click Quick Demo Access */}
        <div className="p-3 rounded bg-[#0D1117] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>PRE-PROVISIONED DEMO PROFILES</span>
            <span className="text-blue-400 font-semibold">FAST ACCESS</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDemoAnalyst}
              disabled={loading}
              className="py-1.5 px-3 rounded text-xs font-mono uppercase tracking-wider bg-[#161B22] hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-blue-500/50 transition"
            >
              Demo Analyst
            </button>
            <button
              type="button"
              onClick={handleDemoAdmin}
              disabled={loading}
              className="py-1.5 px-3 rounded text-xs font-mono uppercase tracking-wider bg-[#161B22] hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-red-500/50 transition"
            >
              Admin Role
            </button>
          </div>
        </div>

        {error && (
          <div className="p-2.5 rounded bg-red-950/80 border border-red-800 text-xs font-mono text-red-300">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                Analyst Full Name
              </label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Danish Khan"
                  className="w-full pl-8 pr-3 py-1.5 text-xs font-mono bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@scamshield.ai"
                className="w-full pl-8 pr-3 py-1.5 text-xs font-mono bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              Access Token / Password
            </label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-8 pr-3 py-1.5 text-xs font-mono bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded font-mono uppercase tracking-wider font-semibold text-xs bg-blue-600 hover:bg-blue-500 text-white transition flex items-center justify-center gap-2 shadow-sm"
          >
            {loading ? (
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <span>{isRegister ? 'CREATE ANALYST ACCOUNT' : 'AUTHENTICATE SESSION'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Footer Toggle */}
        <div className="text-center pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-xs font-mono text-slate-400 hover:text-blue-400 transition"
          >
            {isRegister
              ? '← ALREADY REGISTERED? PROCEED TO SIGN IN'
              : '+ REQUIRE ACCESS? PROVISION NEW ANALYST PROFILE'}
          </button>
        </div>
      </div>
    </div>
  );
};
