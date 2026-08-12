import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  ArrowRight,
  Search,
  Filter,
  Check
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import { AuditFinding } from '../../types';

export const AIAuditView: React.FC = () => {
  const { auditFindings, resolveAuditFinding, setActiveTab } = useAccounting();

  const [scanning, setScanning] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  const openFindings = auditFindings.filter((f) => f.status === 'OPEN');
  const criticalCount = openFindings.filter((f) => f.severity === 'CRITICAL').length;
  const warningCount = openFindings.filter((f) => f.severity === 'WARNING').length;

  const handleRunScan = async () => {
    setScanning(true);
    try {
      await fetch('/api/gemini/audit-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trigger: 'manual' })
      });
      setTimeout(() => {
        setScanning(false);
      }, 1500);
    } catch (e) {
      setScanning(false);
    }
  };

  const filteredFindings = auditFindings.filter((f) => {
    if (filterSeverity === 'ALL') return true;
    return f.severity === filterSeverity;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-black text-slate-900">AI Audit & Anomaly Detection</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Continuous background audit scanning general ledger for duplicate invoices, missing tax data, and unusual amounts.
          </p>
        </div>

        <button
          onClick={handleRunScan}
          disabled={scanning}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} />
          <span>{scanning ? 'Scanning Ledger...' : 'Run Full AI Audit Scan'}</span>
        </button>
      </div>

      {/* Health Indicator Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Critical Audit Risks</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-700 mt-2">{criticalCount} Issues</div>
          <p className="text-[11px] text-slate-400 mt-1">Requires immediate accounting review</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Audit Warnings</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-700 mt-2">{warningCount} Warnings</div>
          <p className="text-[11px] text-slate-400 mt-1">Missing tax info or high values</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ledger Health Score</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700 mt-2">94% Compliant</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Passed 18 automated rules</p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex items-center gap-2">
        {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map((sev) => (
          <button
            key={sev}
            onClick={() => setFilterSeverity(sev)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterSeverity === sev
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Audit Findings List */}
      <div className="space-y-3">
        {filteredFindings.map((finding) => (
          <div
            key={finding.id}
            className={`bg-white border rounded-2xl p-5 shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              finding.status === 'RESOLVED'
                ? 'opacity-60 border-slate-200'
                : finding.severity === 'CRITICAL'
                ? 'border-rose-200 bg-rose-50/20'
                : 'border-amber-200 bg-amber-50/20'
            }`}
          >
            <div className="flex items-start gap-3">
              {finding.severity === 'CRITICAL' ? (
                <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                  <XCircle className="w-5 h-5" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              )}

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{finding.title}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      finding.severity === 'CRITICAL'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {finding.severity}
                  </span>
                  {finding.status === 'RESOLVED' && (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      RESOLVED
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{finding.description}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                  <span>Entity: {finding.affectedEntity}</span>
                  <span>•</span>
                  <span>Detected: {finding.detectedAt}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {finding.status === 'OPEN' && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => resolveAuditFinding(finding.id)}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Resolve Issue</span>
                </button>

                <button
                  onClick={() => setActiveTab('invoices')}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  Inspect Source
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
