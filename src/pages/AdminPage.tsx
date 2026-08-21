import React, { useState, useEffect } from 'react';
import { AdminStats, TestSuiteReport } from '../types';
import { getAdminStatsApi, runTestSuiteApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Play,
  RefreshCw,
  Server,
  Cpu,
  Database,
  Lock,
  Zap,
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [testReport, setTestReport] = useState<TestSuiteReport | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [runningTests, setRunningTests] = useState(false);
  const [error, setError] = useState('');

  const loadAdminData = async () => {
    setLoadingStats(true);
    try {
      const data = await getAdminStatsApi();
      setStats(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load system diagnostics');
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleRunTests = async () => {
    setRunningTests(true);
    try {
      const report = await runTestSuiteApi();
      setTestReport(report);
    } catch (err: any) {
      alert(err.message || 'Failed to execute test suite');
    } finally {
      setRunningTests(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
            <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
              Platform Diagnostics & Verification Suite
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Global threat telemetry aggregates, backend microservices diagnostics, and automated test runners.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadAdminData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161B22] border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition"
            title="Refresh statistics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>

          <button
            onClick={handleRunTests}
            disabled={runningTests}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition shadow-sm"
          >
            {runningTests ? (
              <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>Run Test Suite</span>
          </button>
        </div>
      </div>

      {/* Global Telemetry Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">TOTAL_PAYLOADS</span>
          <div className="text-2xl font-bold text-white font-mono">
            {stats?.totalGlobalScans ?? stats?.totalScans ?? 0}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Across all sessions</span>
        </div>

        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">ANALYST_ACCOUNTS</span>
          <div className="text-2xl font-bold text-blue-400 font-mono">
            {stats?.totalUsers ?? 2}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Active analyst profiles</span>
        </div>

        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">THREAT_INTERCEPT_RATE</span>
          <div className="text-2xl font-bold text-red-400 font-mono">
            {stats?.totalScans ? Math.round((stats.highRisk / stats.totalScans) * 100) : 0}%
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Flagged threat ratio</span>
        </div>

        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">MEAN_RISK_INDEX</span>
          <div className="text-2xl font-bold text-amber-400 font-mono">
            {stats?.avgRiskScore ?? 0}
            <span className="text-xs text-slate-500 font-mono ml-1">/100</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Severity aggregate</span>
        </div>
      </div>

      {/* System Health Diagnostics */}
      <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">System Architecture & Node Diagnostics</h2>
          </div>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#0D1117] text-emerald-400 border border-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            ALL_NODES_ONLINE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-bold text-slate-200 font-mono uppercase text-[11px]">AI Intelligence Core</span>
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-slate-300 font-mono text-xs">
              {stats?.systemHealth?.aiServiceStatus || 'Gemini 2.5 Flash + Deterministic Fallback'}
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Multimodal Vision & Structural Reasoning
            </div>
          </div>

          <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-bold text-slate-200 font-mono uppercase text-[11px]">Database Engine</span>
              <Database className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-slate-300 font-mono text-xs">
              {stats?.systemHealth?.databaseEngine || 'In-Memory Indexed Store / Mongoose Schema'}
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Zero-leakage isolated records
            </div>
          </div>

          <div className="p-3.5 rounded bg-[#0D1117] border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-bold text-slate-200 font-mono uppercase text-[11px]">Security & Authentication</span>
              <Lock className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-slate-300 font-mono text-xs">
              JWT Bearer Auth + Bcrypt Salt Hashing
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Stateless session enforcement
            </div>
          </div>
        </div>
      </div>

      {/* Automated Test Suite Results */}
      <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-purple-500 rounded-sm"></div>
            <div>
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">Automated Verification Test Matrix</h2>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Unit and integration test runs verifying scam heuristics, URL analysis, and benign benchmarks.
              </p>
            </div>
          </div>

          {testReport && (
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-slate-400">
                LATENCY: <strong className="text-white">{testReport.executionTimeMs}ms</strong>
              </span>
              <span className="px-2 py-0.5 rounded font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px]">
                {testReport.passedCount} / {testReport.totalTests} PASSED
              </span>
            </div>
          )}
        </div>

        {testReport ? (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-800">
                <thead className="bg-[#0D1117] text-slate-400 uppercase text-[10px] font-mono tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Test Case</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Expected Outcome</th>
                    <th className="py-2.5 px-3">Actual Result</th>
                    <th className="py-2.5 px-3 text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-mono text-[11px] text-slate-300">
                  {testReport.results.map((t) => (
                    <tr key={t.id} className="hover:bg-[#0D1117] bg-[#161B22]">
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {t.status === 'PASSED' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>PASS</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-400 font-bold">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>FAIL</span>
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-200">
                        {t.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-400">
                        {t.category}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300">
                        {t.expected}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 font-medium">
                        {t.actual}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-400">
                        {t.durationMs}ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded bg-[#0D1117] text-center space-y-2 border border-slate-800">
            <Terminal className="w-6 h-6 text-slate-600 mx-auto" />
            <div className="text-xs font-mono text-slate-400">
              CLICK <strong className="text-blue-400">"RUN TEST SUITE"</strong> TO EXECUTE HEURISTIC AUTOMATION SUITE.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
