import React, { useState, useEffect } from 'react';
import { DashboardStats, ScanItem, ActiveTab } from '../types';
import { getDashboardStatsApi, deleteScanApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Activity,
  Trash2,
  Eye,
  Plus,
  RefreshCw,
  Terminal,
} from 'lucide-react';

interface DashboardPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onViewScanDetail: (scan: ScanItem) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ setActiveTab, onViewScanDetail }) => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await getDashboardStatsApi();
      setStats(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, [user]);

  const handleDeleteScan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this scan from telemetry history?')) return;
    try {
      await deleteScanApi(id);
      loadStats();
    } catch (err) {
      alert('Failed to delete scan');
    }
  };

  const pieData = stats
    ? [
        { name: 'Critical & High', value: stats.highRisk, color: '#ef4444' },
        { name: 'Medium Risk', value: stats.mediumRisk, color: '#f59e0b' },
        { name: 'Low Risk (Safe)', value: stats.lowRisk, color: '#10b981' },
      ].filter(item => item.value > 0)
    : [];

  return (
    <div className="space-y-6 py-4 max-w-7xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
              Telemetry & Threat Intelligence Dashboard
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Real-time multi-vector telemetry, risk severity distributions, and behavioral threat signature aggregates.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={loadStats}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161B22] border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition"
            title="Refresh telemetry"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
          <button
            onClick={() => setActiveTab('analyze-text')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-blue-600 hover:bg-blue-500 text-white transition shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Scan</span>
          </button>
        </div>
      </div>

      {/* Metric Tiles Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Tile 1: Total Scans */}
        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1.5 relative shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500">
            <span>TOTAL_SCANS</span>
            <Activity className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {stats?.totalScans ?? 0}
          </div>
          <span className="text-[10px] text-slate-500 font-mono block">Investigated payloads</span>
        </div>

        {/* Tile 2: High / Critical Risk */}
        <div className="p-4 rounded-lg bg-[#161B22] border border-red-900/40 space-y-1.5 relative shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-red-400">
            <span>HIGH_SEVERITY</span>
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400 font-mono">
            {stats?.highRisk ?? 0}
          </div>
          <span className="text-[10px] text-slate-500 font-mono block">Critical fraud signatures</span>
        </div>

        {/* Tile 3: Medium Risk */}
        <div className="p-4 rounded-lg bg-[#161B22] border border-amber-900/40 space-y-1.5 relative shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400">
            <span>MEDIUM_RISK</span>
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">
            {stats?.mediumRisk ?? 0}
          </div>
          <span className="text-[10px] text-slate-500 font-mono block">Suspicious anomalies</span>
        </div>

        {/* Tile 4: Low Risk */}
        <div className="p-4 rounded-lg bg-[#161B22] border border-emerald-900/40 space-y-1.5 relative shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-emerald-400">
            <span>BENIGN_SAFE</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400 font-mono">
            {stats?.lowRisk ?? 0}
          </div>
          <span className="text-[10px] text-slate-500 font-mono block">Clean benign payloads</span>
        </div>

        {/* Tile 5: Average Risk Index */}
        <div className="p-4 rounded-lg bg-[#161B22] border border-slate-800 space-y-1.5 col-span-2 sm:col-span-1 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500">
            <span>MEAN_SEVERITY</span>
            <span className="text-[10px] font-mono text-blue-400">INDEX</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {stats?.avgRiskScore ?? 0}
            <span className="text-xs text-slate-500 font-mono ml-1">/100</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono block">Aggregate threat index</span>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chart 1: Scan Activity & Threat Timeline */}
        <div className="lg:col-span-8 p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                Daily Payload Volume & Severity Trajectory
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-500">WINDOW: 7_DAYS</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.scansOverTime || []}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={10} fontSmooth="always" tick={{ fill: '#64748b' }} />
                <YAxis stroke="#64748b" fontSize={10} allowDecimals={false} tick={{ fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D1117', borderColor: '#30363D', borderRadius: '6px', fontSize: '11px', color: '#E2E8F0', fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="total" name="Total Payloads" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="highRisk" name="Critical Threats" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorHigh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Risk Level Breakdown (Donut) */}
        <div className="lg:col-span-4 p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 flex flex-col justify-between shadow-sm">
          <div className="border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-4 bg-purple-500 rounded-sm"></div>
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                Risk Classification Ratio
              </h2>
            </div>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0D1117', borderColor: '#30363D', borderRadius: '6px', fontSize: '11px', color: '#E2E8F0', fontFamily: 'monospace' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-xs font-mono text-slate-500 text-center">No telemetry data recorded</div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono pt-2 border-t border-slate-800">
            <div>
              <span className="block w-2 h-2 rounded-full bg-red-500 mx-auto mb-1"></span>
              <span className="text-slate-400">Critical</span>
            </div>
            <div>
              <span className="block w-2 h-2 rounded-full bg-amber-500 mx-auto mb-1"></span>
              <span className="text-slate-400">Medium</span>
            </div>
            <div>
              <span className="block w-2 h-2 rounded-full bg-emerald-500 mx-auto mb-1"></span>
              <span className="text-slate-400">Low/Safe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart 3: Category Distribution */}
      <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-cyan-500 rounded-sm"></div>
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
              Threat Category Vector Distribution
            </h2>
          </div>
          <span className="text-[10px] font-mono text-slate-500">AGGREGATE TAXONOMY</span>
        </div>

        <div className="h-56 w-full pt-2">
          {stats?.categoryDistribution && stats.categoryDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryDistribution.map(c => ({ category: c.category.replace('_', ' '), count: c.count }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                <XAxis dataKey="category" stroke="#64748b" fontSize={10} angle={-10} textAnchor="end" height={40} tick={{ fill: '#64748b' }} />
                <YAxis stroke="#64748b" fontSize={10} allowDecimals={false} tick={{ fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D1117', borderColor: '#30363D', borderRadius: '6px', fontSize: '11px', color: '#E2E8F0', fontFamily: 'monospace' }}
                />
                <Bar dataKey="count" name="Identified Instances" fill="#3b82f6" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-xs font-mono text-slate-500 text-center py-16">No category metrics logged</div>
          )}
        </div>
      </div>

      {/* Recent Scans Data Grid Table */}
      <div className="p-5 rounded-lg bg-[#161B22] border border-slate-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-emerald-500 rounded-sm"></div>
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
              Recent Telemetry Logs & Analysis Feed
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('history')}
            className="text-xs font-mono uppercase tracking-wider text-blue-400 hover:text-blue-300 transition"
          >
            Full Log Archive →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-800">
            <thead className="bg-[#0D1117] text-slate-400 uppercase text-[10px] font-mono tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Vector</th>
                <th className="py-2.5 px-3">Payload Extract</th>
                <th className="py-2.5 px-3">Taxonomy</th>
                <th className="py-2.5 px-3">Index</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono text-slate-300">
              {stats?.recentScans && stats.recentScans.length > 0 ? (
                stats.recentScans.map((scan) => (
                  <tr
                    key={scan.id}
                    onClick={() => onViewScanDetail(scan)}
                    className="hover:bg-[#0D1117] cursor-pointer transition bg-[#161B22]"
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap text-slate-400 text-[11px]">
                      {new Date(scan.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-2.5 px-3 uppercase text-[10px] text-blue-400 font-bold">
                      {scan.type}
                    </td>
                    <td className="py-2.5 px-3 max-w-xs truncate font-sans text-slate-200 text-xs">
                      {scan.inputSnippet}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 text-xs">
                      {scan.category.replace('_', ' ')}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-white">
                      {scan.riskScore}/100
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${
                        scan.riskLevel === 'CRITICAL'
                          ? 'bg-red-950 text-red-300 border-red-800'
                          : scan.riskLevel === 'HIGH'
                          ? 'bg-orange-950 text-orange-300 border-orange-800'
                          : scan.riskLevel === 'MEDIUM'
                          ? 'bg-amber-950 text-amber-300 border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      }`}>
                        {scan.riskLevel}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewScanDetail(scan);
                          }}
                          className="p-1 rounded text-slate-400 hover:text-blue-400 transition"
                          title="Inspect payload"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteScan(scan.id, e)}
                          className="p-1 rounded text-slate-400 hover:text-red-400 transition"
                          title="Purge record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 font-mono text-xs">
                    NO TELEMETRY LOGS RECORDED. EXECUTE A SCAN TO POPULATE.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
