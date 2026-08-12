import React, { useState } from 'react';
import {
  BarChart3,
  Download,
  FileSpreadsheet,
  FileCheck,
  Building2,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

export const ReportsView: React.FC = () => {
  const { accounts, company, financialYear } = useAccounting();

  const [activeReport, setActiveReport] = useState<'PL' | 'BS' | 'TB' | 'GST'>('PL');

  // P&L Calculations
  const revenueAccounts = accounts.filter((a) => a.type === 'REVENUE');
  const expenseAccounts = accounts.filter((a) => a.type === 'EXPENSES');

  const totalRevenue = revenueAccounts.reduce((s, a) => s + a.balance, 0) || 1240000;
  const totalExpenses = expenseAccounts.reduce((s, a) => s + a.balance, 0) || 780000;
  const netProfit = totalRevenue - totalExpenses;

  // Balance Sheet Calculations
  const assetAccounts = accounts.filter((a) => a.type === 'ASSETS');
  const liabilityAccounts = accounts.filter((a) => a.type === 'LIABILITIES');
  const equityAccounts = accounts.filter((a) => a.type === 'EQUITY');

  const totalAssets = assetAccounts.reduce((s, a) => s + a.balance, 0) || 3120000;
  const totalLiabilities = liabilityAccounts.reduce((s, a) => s + a.balance, 0) || 820000;
  const totalEquity = equityAccounts.reduce((s, a) => s + a.balance, 0) + netProfit || 2300000;

  // Trial Balance Totals
  const totalTrialDebits = accounts.reduce((s, a) => s + (a.type === 'ASSETS' || a.type === 'EXPENSES' ? a.balance : 0), 0);
  const totalTrialCredits = accounts.reduce((s, a) => s + (a.type === 'LIABILITIES' || a.type === 'EQUITY' || a.type === 'REVENUE' ? a.balance : 0), 0);

  const formatINR = (v: number) => '₹' + v.toLocaleString('en-IN');

  const handleExportCSV = () => {
    alert(`Exporting ${activeReport} report for ${financialYear} as CSV file.`);
  };

  const handleExportPDF = () => {
    alert(`Generating PDF document for ${activeReport} report...`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Financial Reports & GST Statements
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {company.name} • {financialYear}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Report Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'PL', label: 'Profit & Loss Statement (P&L)' },
          { id: 'BS', label: 'Balance Sheet' },
          { id: 'TB', label: 'Trial Balance' },
          { id: 'GST', label: 'GST Return Summary (GSTR-3B)' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveReport(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeReport === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profit & Loss Report */}
      {activeReport === 'PL' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4 text-center">
            <h2 className="text-lg font-black text-slate-900">{company.name}</h2>
            <h3 className="text-sm font-bold text-blue-700 mt-0.5">STATEMENT OF PROFIT AND LOSS</h3>
            <p className="text-xs text-slate-500 font-medium">For Period: 01-Apr-2025 to 31-Mar-2026 ({financialYear})</p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Revenue Section */}
            <div>
              <div className="bg-slate-100 p-2.5 rounded-lg font-bold text-slate-800 uppercase tracking-wider flex justify-between">
                <span>I. REVENUE FROM OPERATIONS</span>
                <span>AMOUNT (INR)</span>
              </div>
              <div className="divide-y divide-slate-100">
                {revenueAccounts.map((a) => (
                  <div key={a.id} className="py-2.5 px-3 flex justify-between font-medium">
                    <span>{a.code} - {a.name}</span>
                    <span className="font-bold text-slate-900">{formatINR(a.balance)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 px-3 flex justify-between font-black text-slate-900 text-sm border-t border-slate-200">
                <span>TOTAL REVENUE (A)</span>
                <span className="text-blue-700">{formatINR(totalRevenue)}</span>
              </div>
            </div>

            {/* Expenses Section */}
            <div>
              <div className="bg-slate-100 p-2.5 rounded-lg font-bold text-slate-800 uppercase tracking-wider flex justify-between">
                <span>II. EXPENSES</span>
                <span>AMOUNT (INR)</span>
              </div>
              <div className="divide-y divide-slate-100">
                {expenseAccounts.map((a) => (
                  <div key={a.id} className="py-2.5 px-3 flex justify-between font-medium">
                    <span>{a.code} - {a.name}</span>
                    <span className="font-bold text-slate-900">{formatINR(a.balance)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 px-3 flex justify-between font-black text-slate-900 text-sm border-t border-slate-200">
                <span>TOTAL EXPENSES (B)</span>
                <span className="text-rose-700">{formatINR(totalExpenses)}</span>
              </div>
            </div>

            {/* Net Profit Summary */}
            <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-xl flex items-center justify-between text-sm font-black">
              <span className="text-blue-950 uppercase tracking-wider">NET OPERATING PROFIT BEFORE TAX (A - B)</span>
              <span className="text-xl text-emerald-700">{formatINR(netProfit)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Balance Sheet Report */}
      {activeReport === 'BS' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4 text-center">
            <h2 className="text-lg font-black text-slate-900">{company.name}</h2>
            <h3 className="text-sm font-bold text-blue-700 mt-0.5">BALANCE SHEET STATEMENT</h3>
            <p className="text-xs text-slate-500 font-medium">As on 31-Mar-2026 ({financialYear})</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {/* Assets */}
            <div className="space-y-3">
              <div className="bg-slate-100 p-2.5 rounded-lg font-bold text-slate-800 uppercase tracking-wider flex justify-between">
                <span>ASSETS</span>
                <span>AMOUNT (INR)</span>
              </div>
              <div className="divide-y divide-slate-100">
                {assetAccounts.map((a) => (
                  <div key={a.id} className="py-2 px-2 flex justify-between font-medium">
                    <span>{a.code} - {a.name}</span>
                    <span className="font-bold">{formatINR(a.balance)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 px-2 flex justify-between font-black text-sm text-emerald-700 border-t border-slate-200">
                <span>TOTAL ASSETS</span>
                <span>{formatINR(totalAssets)}</span>
              </div>
            </div>

            {/* Liabilities & Equity */}
            <div className="space-y-3">
              <div className="bg-slate-100 p-2.5 rounded-lg font-bold text-slate-800 uppercase tracking-wider flex justify-between">
                <span>LIABILITIES & EQUITY</span>
                <span>AMOUNT (INR)</span>
              </div>
              <div className="divide-y divide-slate-100">
                {liabilityAccounts.map((a) => (
                  <div key={a.id} className="py-2 px-2 flex justify-between font-medium">
                    <span>{a.code} - {a.name}</span>
                    <span className="font-bold">{formatINR(a.balance)}</span>
                  </div>
                ))}
                {equityAccounts.map((a) => (
                  <div key={a.id} className="py-2 px-2 flex justify-between font-medium">
                    <span>{a.code} - {a.name}</span>
                    <span className="font-bold">{formatINR(a.balance)}</span>
                  </div>
                ))}
                <div className="py-2 px-2 flex justify-between font-medium text-emerald-700">
                  <span>Current Year Retained Profit</span>
                  <span className="font-bold">{formatINR(netProfit)}</span>
                </div>
              </div>
              <div className="pt-2 px-2 flex justify-between font-black text-sm text-blue-700 border-t border-slate-200">
                <span>TOTAL LIABILITIES & EQUITY</span>
                <span>{formatINR(totalLiabilities + totalEquity)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trial Balance Report */}
      {activeReport === 'TB' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-200 pb-3 text-center">
            <h2 className="text-lg font-black text-slate-900">{company.name}</h2>
            <h3 className="text-sm font-bold text-blue-700">GENERAL LEDGER TRIAL BALANCE</h3>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Account Title</th>
                  <th className="p-3">Type</th>
                  <th className="p-3 text-right">Debit Balance (₹)</th>
                  <th className="p-3 text-right">Credit Balance (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {accounts.map((a) => {
                  const isDebit = a.type === 'ASSETS' || a.type === 'EXPENSES';
                  return (
                    <tr key={a.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-mono font-bold text-blue-700">{a.code}</td>
                      <td className="p-2.5 font-bold text-slate-800">{a.name}</td>
                      <td className="p-2.5 text-slate-500">{a.type}</td>
                      <td className="p-2.5 text-right font-mono font-bold text-slate-900">
                        {isDebit ? formatINR(a.balance) : '-'}
                      </td>
                      <td className="p-2.5 text-right font-mono font-bold text-slate-900">
                        {!isDebit ? formatINR(a.balance) : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-slate-200/80 font-black text-slate-900">
                <tr>
                  <td colSpan={3} className="p-3 uppercase">Total Trial Balance</td>
                  <td className="p-3 text-right font-mono text-emerald-700">{formatINR(totalTrialDebits)}</td>
                  <td className="p-3 text-right font-mono text-blue-700">{formatINR(totalTrialCredits)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* GST Return Summary */}
      {activeReport === 'GST' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="border-b border-slate-200 pb-3 text-center">
            <h2 className="text-lg font-black text-slate-900">{company.name}</h2>
            <h3 className="text-sm font-bold text-blue-700">GSTR-3B RETURN SUMMARY STATEMENT</h3>
            <p className="text-xs text-slate-500 font-mono">GSTIN: {company.gstin}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bold">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <span className="text-slate-500 uppercase block text-[10px]">Outward Taxable Value</span>
              <span className="text-xl font-black text-blue-800">₹12,40,000</span>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span className="text-slate-500 uppercase block text-[10px]">Eligible Input Tax Credit (ITC)</span>
              <span className="text-xl font-black text-emerald-800">₹1,12,000</span>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
              <span className="text-slate-500 uppercase block text-[10px]">Net GST Liability Payable</span>
              <span className="text-xl font-black text-purple-800">₹1,11,200</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
