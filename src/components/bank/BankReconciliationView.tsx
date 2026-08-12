import React, { useState } from 'react';
import {
  Building2,
  Upload,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  XCircle,
  Plus,
  Search,
  Filter,
  RefreshCw,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import { BankTransaction } from '../../types';

export const BankReconciliationView: React.FC = () => {
  const { bankTransactions, matchBankTransaction, createJournalFromBankTx, accounts } = useAccounting();

  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedTxForEntry, setSelectedTxForEntry] = useState<BankTransaction | null>(null);
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id || 'acc-50');

  const matchedCount = bankTransactions.filter((b) => b.matchStatus === 'MATCHED').length;
  const totalCount = bankTransactions.length;
  const matchPercentage = Math.round((matchedCount / (totalCount || 1)) * 100);

  const filteredTx = bankTransactions.filter((b) => {
    if (filterStatus === 'ALL') return true;
    return b.matchStatus === filterStatus;
  });

  const handleCreateEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTxForEntry) {
      createJournalFromBankTx(selectedTxForEntry, selectedAccountId);
      setSelectedTxForEntry(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-black text-slate-900">HDFC Primary Account Reconciliation</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Automatically compares bank statement line items against official general ledger records.
          </p>
        </div>

        {/* Upload Statement Button */}
        <label className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors flex items-center gap-2 shrink-0">
          <Upload className="w-4 h-4" />
          <span>Upload Bank Statement (CSV/PDF)</span>
          <input type="file" className="hidden" accept=".csv,.xlsx,.pdf" />
        </label>
      </div>

      {/* Reconciliation Progress Meter */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="text-slate-800 uppercase tracking-wider">Reconciliation Progress</span>
            <span className="text-blue-600 font-mono">
              {matchedCount} of {totalCount} Transactions Reconciled
            </span>
          </div>
          <span className="text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">{matchPercentage}% Matched</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
          <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${matchPercentage}%` }} />
          <div className="bg-amber-400 h-full" style={{ width: `${Math.min(100 - matchPercentage, 12)}%` }} />
          <div className="bg-slate-200 h-full flex-1" />
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 pt-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Matched ({matchedCount})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Possible Match (1)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Unmatched ({totalCount - matchedCount})
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['ALL', 'UNMATCHED', 'POSSIBLE_MATCH', 'MATCHED'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              filterStatus === st
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {st === 'ALL' ? 'All Transactions' : st.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Bank Statement Description</th>
                <th className="p-3.5">Ref No</th>
                <th className="p-3.5 text-right">Amount (₹)</th>
                <th className="p-3.5 text-center">Match Status</th>
                <th className="p-3.5 text-right">Reconciliation Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 text-slate-600 font-mono">{tx.date}</td>
                  <td className="p-3.5">
                    <div className="font-bold text-slate-800">{tx.description}</div>
                    {tx.matchedEntityName && (
                      <div className="text-[10px] text-blue-600 font-medium">
                        Linked Party: {tx.matchedEntityName}
                      </div>
                    )}
                  </td>
                  <td className="p-3.5 font-mono text-slate-500">{tx.referenceNumber}</td>
                  <td className="p-3.5 text-right font-black">
                    <span className={tx.type === 'CREDIT' ? 'text-emerald-700' : 'text-slate-900'}>
                      {tx.type === 'CREDIT' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    {tx.matchStatus === 'MATCHED' ? (
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> MATCHED
                      </span>
                    ) : tx.matchStatus === 'POSSIBLE_MATCH' ? (
                      <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-600" /> POSSIBLE MATCH ({tx.confidenceScore}%)
                      </span>
                    ) : (
                      <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <HelpCircle className="w-3 h-3 text-slate-400" /> UNMATCHED
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    {tx.matchStatus !== 'MATCHED' ? (
                      <>
                        <button
                          onClick={() => matchBankTransaction(tx.id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors shadow-xs"
                        >
                          Confirm Match
                        </button>
                        <button
                          onClick={() => setSelectedTxForEntry(tx)}
                          className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg text-xs transition-colors"
                        >
                          Create Entry
                        </button>
                      </>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-bold">Reconciled ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Journal Entry Modal for Unmatched Bank Tx */}
      {selectedTxForEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Create Matching Journal Voucher</h3>
            <p className="text-xs text-slate-600">
              For bank transaction <span className="font-bold">{selectedTxForEntry.description}</span> (₹
              {selectedTxForEntry.amount.toLocaleString('en-IN')})
            </p>

            <form onSubmit={handleCreateEntrySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Select Opposite Account</label>
                <select
                  value={selectedAccountId}
                  onChange={(e) => setSelectedAccountId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-bold bg-white"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} - {a.name} ({a.type})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTxForEntry(null)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-xs"
                >
                  Post Journal Entry & Match
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
