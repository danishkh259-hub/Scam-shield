import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  Shield,
  MessageSquareWarning,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  History,
  BookOpen,
  User as UserIcon,
  LogOut,
  Chrome,
  Terminal,
  Menu,
  X,
  Activity,
} from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAuth: () => void;
  onOpenExtension: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuth,
  onOpenExtension,
}) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: React.ElementType; adminOnly?: boolean }[] = [
    { id: 'home', label: 'Overview', icon: Shield },
    { id: 'analyze-text', label: 'Message Lab', icon: MessageSquareWarning },
    { id: 'check-url', label: 'URL Inspector', icon: Globe },
    { id: 'screenshot', label: 'Vision OCR', icon: ImageIcon },
    { id: 'dashboard', label: 'Telemetry', icon: LayoutDashboard },
    { id: 'history', label: 'Audit Log', icon: History },
    { id: 'learn', label: 'Threat Center', icon: BookOpen },
    { id: 'admin', label: 'Diagnostics', icon: Terminal },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-[#0D1117]">
      {/* Top System Status Bar */}
      <div className="border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 py-1 flex items-center justify-between text-[10px] font-mono text-slate-500 bg-[#090D13]">
        <div className="flex items-center gap-4">
          <span className="tracking-widest uppercase text-slate-400">System Monitor v4.2.0</span>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>ACTIVE SECURITY ENGINE</span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-slate-400">
          <span>THREAT SIGNATURE: <strong className="text-slate-300">0x82f..910c</strong></span>
          <span className="text-slate-600">|</span>
          <span>DATABASE: <strong className="text-blue-400">SYNC_COMPLETE</strong></span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-blue-500 transition">
              S
            </div>
            <div>
              <span className="text-sm font-bold tracking-wider uppercase text-white flex items-center gap-1">
                Scam<span className="text-blue-400">Shield</span>
                <span className="text-[10px] font-mono text-slate-500 font-normal ml-1">/ GRID</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition uppercase tracking-wider ${
                    isActive
                      ? 'bg-[#161B22] text-blue-400 border border-slate-700 font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#161B22]/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Extension Demo Trigger */}
            <button
              onClick={onOpenExtension}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#161B22] border border-slate-800 hover:border-slate-700 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition"
              title="Browser Extension Sandbox"
            >
              <Chrome className="w-3.5 h-3.5 text-blue-400" />
              <span>Sandbox</span>
            </button>

            {/* Auth Button / User Profile */}
            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#161B22] border border-slate-800 text-xs font-mono">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                  <span className="text-slate-300 max-w-[110px] truncate">{user.name}</span>
                  {user.role === 'admin' && (
                    <span className="px-1 py-0.2 rounded text-[9px] font-bold bg-rose-950/80 text-rose-300 border border-rose-800">
                      ADMIN
                    </span>
                  )}
                </div>
                <button
                  onClick={logout}
                  className="p-1.5 rounded text-slate-400 hover:text-rose-400 hover:bg-[#161B22] border border-transparent hover:border-slate-800 transition"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white transition shadow-sm"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Auth / Demo</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded text-slate-400 hover:text-white hover:bg-[#161B22] border border-slate-800 transition"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 space-y-1 bg-[#0D1117] border-b border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded text-xs font-mono uppercase tracking-wider transition ${
                  isActive
                    ? 'bg-[#161B22] text-blue-400 border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-[#161B22]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => {
              onOpenExtension();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded text-xs font-mono uppercase tracking-wider text-slate-400 hover:bg-[#161B22] transition"
          >
            <Chrome className="w-4 h-4 text-blue-400" />
            <span>Browser Extension Sandbox</span>
          </button>
        </div>
      )}
    </header>
  );
};
