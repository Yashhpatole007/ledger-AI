import React, { useState } from 'react';
import {
  Receipt,
  Search,
  Filter,
  Plus,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  FileText,
  UserCheck,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import { JournalEntry, JournalLine } from '../../types';

export const TransactionsView: React.FC = () => {
  const { journalEntries, accounts, postJournalEntry, approveJournalEntry, rejectJournalEntry } = useAccounting();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTx, setSelectedTx] = useState<JournalEntry | null>(null);

  // Modal for new Journal Voucher
  const [showNewVoucherModal, setShowNewVoucherModal] = useState(false);
  const [voucherRef, setVoucherRef] = useState(`REF-${Date.now().toString().slice(-4)}`);
  const [voucherDesc, setVoucherDesc] = useState('');
  const [voucherDate, setVoucherDate] = useState(new Date().toISOString().split('T')[0]);
  const [voucherLines, setVoucherLines] = useState<JournalLine[]>([
    { id: '1', accountId: accounts[0]?.id || 'acc-1', accountCode: accounts[0]?.code || '1000', accountName: accounts[0]?.name || 'Cash', debit: 10000, credit: 0 },
    { id: '2', accountId: accounts[1]?.id || 'acc-2', accountCode: accounts[1]?.code || '1010', accountName: accounts[1]?.name || 'Bank', debit: 0, credit: 10000 }
  ]);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredEntries = journalEntries.filter((e) => {
    const matchesSearch =
      e.journalId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddLine = () => {
    setVoucherLines((prev) => [
      ...prev,
      {
        id: `line-${Date.now()}`,
        accountId: accounts[0].id,
        accountCode: accounts[0].code,
        accountName: accounts[0].name,
        debit: 0,
        credit: 0
      }
    ]);
  };

  const handleLineChange = (index: number, field: keyof JournalLine, value: any) => {
    const updated = [...voucherLines];
    if (field === 'accountId') {
      const acc = accounts.find((a) => a.id === value);
      if (acc) {
        updated[index].accountId = acc.id;
        updated[index].accountCode = acc.code;
        updated[index].accountName = acc.name;
      }
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setVoucherLines(updated);
  };

  const totalDebit = voucherLines.reduce((s, l) => s + (Number(l.debit) || 0), 0);
  const totalCredit = voucherLines.reduce((s, l) => s + (Number(l.credit) || 0), 0);

  const handleCreateVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      setFormError('Unbalanced Entry! Total Debits must equal Total Credits.');
      return;
    }

    const res = postJournalEntry({
      journalId: `JE-${Date.now().toString().slice(-4)}`,
      date: voucherDate,
      reference: voucherRef,
      description: voucherDesc || 'Manual Journal Voucher',
      lines: voucherLines,
      debitTotal: totalDebit,
      creditTotal: totalCredit,
      status: 'APPROVED',
      createdBy: 'Priya Patel'
    });

    if (res.success) {
      setShowNewVoucherModal(false);
      setFormError(null);
    } else {
      setFormError(res.message);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-blue-600" />
            General Ledger & Journal Entries
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit-ready double-entry transaction management system. Hard rule: Debits must equal Credits.
          </p>
        </div>

        <button
          onClick={() => setShowNewVoucherModal(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Journal Voucher</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search Journal ID, reference or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="APPROVED">APPROVED (Ledger Posted)</option>
            <option value="PENDING_REVIEW">PENDING REVIEW</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-3.5">Journal ID</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Reference</th>
                <th className="p-3.5">Description</th>
                <th className="p-3.5 text-right">Debit (₹)</th>
                <th className="p-3.5 text-right">Credit (₹)</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredEntries.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold font-mono text-blue-700">{tx.journalId}</td>
                  <td className="p-3.5 text-slate-600">{tx.date}</td>
                  <td className="p-3.5 font-mono text-slate-700">{tx.reference}</td>
                  <td className="p-3.5 max-w-[240px] truncate text-slate-800" title={tx.description}>
                    {tx.description}
                  </td>
                  <td className="p-3.5 text-right font-bold text-slate-900">
                    ₹{tx.debitTotal.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3.5 text-right font-bold text-slate-900">
                    ₹{tx.creditTotal.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3.5 text-center">
                    {tx.status === 'APPROVED' ? (
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                        APPROVED
                      </span>
                    ) : tx.status === 'PENDING_REVIEW' ? (
                      <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                        PENDING REVIEW
                      </span>
                    ) : (
                      <span className="bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                        REJECTED
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setSelectedTx(tx)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-colors"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Detail Drawer / Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Journal Entry Details</span>
                <h3 className="text-lg font-black text-slate-900 font-mono">{selectedTx.journalId}</h3>
              </div>
              <button onClick={() => setSelectedTx(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl text-xs font-medium border border-slate-200">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Date</span>
                <span className="text-slate-800 font-semibold">{selectedTx.date}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Reference</span>
                <span className="text-slate-800 font-mono font-semibold">{selectedTx.reference}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Created By</span>
                <span className="text-slate-800 font-semibold">{selectedTx.createdBy}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Approved By</span>
                <span className="text-slate-800 font-semibold">{selectedTx.approvedBy || 'Pending'}</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 italic bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
              "{selectedTx.description}"
            </p>

            {/* Double-Entry Lines Table */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wider">Double-Entry Lines</h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Code</th>
                      <th className="p-2.5">Account Name</th>
                      <th className="p-2.5 text-right">Debit (₹)</th>
                      <th className="p-2.5 text-right">Credit (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {selectedTx.lines.map((l, i) => (
                      <tr key={i}>
                        <td className="p-2.5 text-slate-500 font-bold">{l.accountCode}</td>
                        <td className="p-2.5 font-sans font-bold text-slate-800">{l.accountName}</td>
                        <td className="p-2.5 text-right font-bold text-emerald-700">
                          {l.debit > 0 ? `₹${l.debit.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-2.5 text-right font-bold text-blue-700">
                          {l.credit > 0 ? `₹${l.credit.toLocaleString('en-IN')}` : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Audit Trail & Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">
                Created: {new Date(selectedTx.createdAt).toLocaleString()}
              </span>
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Journal Voucher Modal */}
      {showNewVoucherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Create Manual Journal Voucher</h3>
              <button onClick={() => setShowNewVoucherModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVoucher} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Date</label>
                  <input
                    type="date"
                    value={voucherDate}
                    onChange={(e) => setVoucherDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Reference Number</label>
                  <input
                    type="text"
                    value={voucherRef}
                    onChange={(e) => setVoucherRef(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Description</label>
                  <input
                    type="text"
                    value={voucherDesc}
                    onChange={(e) => setVoucherDesc(e.target.value)}
                    placeholder="Voucher narrative..."
                    className="w-full p-2 border border-slate-200 rounded-lg font-medium"
                  />
                </div>
              </div>

              {/* Journal Voucher Lines */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Double Entry Lines</span>
                  <button
                    type="button"
                    onClick={handleAddLine}
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Account Line
                  </button>
                </div>

                {voucherLines.map((line, idx) => (
                  <div key={line.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <select
                      value={line.accountId}
                      onChange={(e) => handleLineChange(idx, 'accountId', e.target.value)}
                      className="flex-1 p-1.5 border border-slate-200 rounded-lg bg-white font-bold"
                    >
                      {accounts.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.code} - {a.name} ({a.type})
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      placeholder="Debit (₹)"
                      value={line.debit || ''}
                      onChange={(e) => handleLineChange(idx, 'debit', Number(e.target.value))}
                      className="w-28 p-1.5 border border-slate-200 rounded-lg bg-white font-bold text-right text-emerald-700"
                    />

                    <input
                      type="number"
                      placeholder="Credit (₹)"
                      value={line.credit || ''}
                      onChange={(e) => handleLineChange(idx, 'credit', Number(e.target.value))}
                      className="w-28 p-1.5 border border-slate-200 rounded-lg bg-white font-bold text-right text-blue-700"
                    />
                  </div>
                ))}
              </div>

              {/* Math Check */}
              <div className="p-3 bg-slate-100 rounded-xl flex items-center justify-between font-bold">
                <span>Total Debit: ₹{totalDebit.toLocaleString('en-IN')}</span>
                <span>Total Credit: ₹{totalCredit.toLocaleString('en-IN')}</span>
                <span className={Math.abs(totalDebit - totalCredit) < 0.01 ? 'text-emerald-600' : 'text-rose-600'}>
                  {Math.abs(totalDebit - totalCredit) < 0.01 ? '✓ Balanced' : '✗ Unbalanced'}
                </span>
              </div>

              {formError && <p className="text-rose-600 font-bold">{formError}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewVoucherModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-xs"
                >
                  Post Voucher Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
