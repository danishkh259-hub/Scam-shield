import React, { useState, useEffect } from 'react';
import { ScanItem } from '../types';
import { getScansApi, deleteScanApi } from '../services/api';
import {
  History,
  Search,
  Trash2,
  Eye,
  RefreshCw,
  FileText,
  Globe,
  Image as ImageIcon,
  Terminal,
} from 'lucide-react';

interface HistoryPageProps {
  onViewScanDetail: (scan: ScanItem) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onViewScanDetail }) => {
  const [scans, setScans] = useState<ScanItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const fetchScans = async () => {
    setLoading(true);
    try {
      const data = await getScansApi();
      setScans(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScans();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this scan record from the telemetry database?')) return;
    try {
      await deleteScanApi(id);
      setScans(scans.filter(s => s.id !== id));
    } catch (err) {
      alert('Failed to delete scan');
    }
  };

  const filteredScans = scans.filter((scan) => {
    const matchesSearch =
      scan.inputSnippet.toLowerCase().includes(search.toLowerCase()) ||
      scan.category.toLowerCase().includes(search.toLowerCase()) ||
      scan.summary.toLowerCase().includes(search.toLowerCase());

    const matchesRisk = selectedRisk === 'ALL' || scan.riskLevel === selectedRisk;
    const matchesType = selectedType === 'ALL' || scan.type === selectedType;

    return matchesSearch && matchesRisk && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'url':
        return <Globe className="w-3.5 h-3.5 text-blue-400" />;
      case 'screenshot':
        return <ImageIcon className="w-3.5 h-3.5 text-purple-400" />;
      case 'text':
      default:
        return <FileText className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-blue-500 rounded-sm"></div>
            <h1 className="text-base font-bold text-white uppercase tracking-widest font-mono">
              Investigation Audit Log & Telemetry Archive
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Complete sequential log of analyzed text bodies, URL endpoints, and screenshot OCR forensic assessments.
          </p>
        </div>

        <button
          onClick={fetchScans}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161B22] border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Sync Archive</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-3.5 rounded-lg bg-[#161B22] border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-sm">
        {/* Search */}
        <div className="md:col-span-6 relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search keywords, target URLs, signatures..."
            className="w-full pl-8 pr-3 py-1.5 text-xs font-mono bg-[#0D1117] rounded border border-slate-700 focus:outline-none focus:border-blue-500 text-slate-200 placeholder-slate-600 transition"
          />
        </div>

        {/* Risk Filter */}
        <div className="md:col-span-3">
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="w-full py-1.5 px-2.5 text-xs font-mono bg-[#0D1117] text-slate-300 rounded border border-slate-700 focus:outline-none focus:border-blue-500 transition"
          >
            <option value="ALL">TIER: ALL RISKS</option>
            <option value="CRITICAL">TIER: CRITICAL</option>
            <option value="HIGH">TIER: HIGH</option>
            <option value="MEDIUM">TIER: MEDIUM</option>
            <option value="LOW">TIER: LOW (BENIGN)</option>
          </select>
        </div>

        {/* Type Filter */}
        <div className="md:col-span-3">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full py-1.5 px-2.5 text-xs font-mono bg-[#0D1117] text-slate-300 rounded border border-slate-700 focus:outline-none focus:border-blue-500 transition"
          >
            <option value="ALL">VECTOR: ALL TYPES</option>
            <option value="text">VECTOR: MESSAGE TEXT</option>
            <option value="url">VECTOR: URL TARGET</option>
            <option value="screenshot">VECTOR: SCREENSHOT OCR</option>
          </select>
        </div>
      </div>

      {/* Scans Table Card */}
      <div className="rounded-lg bg-[#161B22] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#0D1117] text-slate-400 uppercase text-[10px] font-mono tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Vector</th>
                <th className="py-2.5 px-3">Examined Target</th>
                <th className="py-2.5 px-3">Taxonomy</th>
                <th className="py-2.5 px-3">Index</th>
                <th className="py-2.5 px-3">Severity</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono text-slate-300">
              {filteredScans.length > 0 ? (
                filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    onClick={() => onViewScanDetail(scan)}
                    className="hover:bg-[#0D1117] cursor-pointer transition bg-[#161B22]"
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap text-slate-400 text-[11px]">
                      {new Date(scan.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-1.5 font-bold uppercase text-[10px] text-slate-300">
                        {getTypeIcon(scan.type)}
                        <span>{scan.type}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 max-w-sm truncate text-slate-200 font-sans text-xs">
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
                          title="Inspect report"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDelete(scan.id, e)}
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
                  <td colSpan={7} className="py-10 text-center text-slate-500 font-mono text-xs">
                    {loading ? 'SYNCHRONIZING AUDIT ARCHIVE...' : 'NO MATCHING RECORDS FOUND IN TELEMETRY LOGS.'}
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
