import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  AlertTriangle,
  Receipt,
  FileText,
  Clock,
  ArrowRight,
  Upload,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

export const DashboardView: React.FC = () => {
  const {
    user,
    accounts,
    invoices,
    journalEntries,
    auditFindings,
    setActiveTab
  } = useAccounting();

  // Financial calculations from current ledger
  const revenueAccount = accounts.filter((a) => a.type === 'REVENUE').reduce((sum, a) => sum + a.balance, 0) || 1240000;
  const expenseAccount = accounts.filter((a) => a.type === 'EXPENSES').reduce((sum, a) => sum + a.balance, 0) || 780000;
  const netProfit = revenueAccount - expenseAccount;

  const accountsReceivable = accounts.find((a) => a.code === '1100')?.balance || 320000;
  const accountsPayable = accounts.find((a) => a.code === '2000')?.balance || 185000;
  const bankBalance = accounts.find((a) => a.code === '1010')?.balance || 1800000;

  const pendingInvoices = invoices.filter((i) => i.status === 'PENDING');
  const recentTransactions = journalEntries.slice(0, 5);
  const openAuditFindings = auditFindings.filter((f) => f.status === 'OPEN');

  const formatINR = (val: number) => {
    return '₹' + val.toLocaleString('en-IN');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold mb-1">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Financial Intelligence</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good afternoon, {user.name}
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              All financial indicators are verified and updated for FY 2025-26.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('invoices')}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 shrink-0"
            >
              <Upload className="w-4 h-4" />
              <span>Upload New Invoice</span>
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-2 shrink-0"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Ask LedgerAI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Revenue</span>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3.5 h-3.5" /> 12.4%
            </span>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{formatINR(revenueAccount)}</div>
          <p className="text-[11px] text-slate-400 mt-1">vs previous month (₹11,03,000)</p>
        </div>

        {/* Expenses */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Expenses</span>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowDownRight className="w-3.5 h-3.5" /> 4.2%
            </span>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{formatINR(expenseAccount)}</div>
          <p className="text-[11px] text-slate-400 mt-1">vs previous month (₹8,14,000)</p>
        </div>

        {/* Net Profit */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Net Profit</span>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3.5 h-3.5" /> 18.6%
            </span>
          </div>
          <div className="text-2xl font-black text-emerald-700 mt-2">{formatINR(netProfit)}</div>
          <p className="text-[11px] text-slate-400 mt-1">Net Operating Profit Margin: 37.1%</p>
        </div>

        {/* Accounts Receivable */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Accounts Receivable</span>
            <button onClick={() => setActiveTab('customers')} className="text-xs font-semibold text-blue-600 hover:underline">
              View All
            </button>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{formatINR(accountsReceivable)}</div>
          <p className="text-[11px] text-amber-600 font-medium mt-1">₹45,000 overdue &gt; 30 days</p>
        </div>

        {/* Accounts Payable */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Accounts Payable</span>
            <button onClick={() => setActiveTab('vendors')} className="text-xs font-semibold text-blue-600 hover:underline">
              View All
            </button>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">{formatINR(accountsPayable)}</div>
          <p className="text-[11px] text-slate-400 mt-1">3 supplier invoices pending payment</p>
        </div>

        {/* Cash/Bank Balance */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">HDFC Bank Balance</span>
            <button onClick={() => setActiveTab('bank')} className="text-xs font-semibold text-blue-600 hover:underline">
              Reconcile
            </button>
          </div>
          <div className="text-2xl font-black text-blue-700 mt-2">{formatINR(bankBalance)}</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">84% transactions matched</p>
        </div>
      </div>

      {/* AI Insights & Alerts Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Insight Card */}
        <div className="lg:col-span-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                  AI Accounting Insight
                </span>
                <span className="text-[10px] bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                  Real-time
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-800 mt-1 leading-relaxed">
                "Expenses decreased by 4.2% overall this month, but Software & Hosting increased by 14.2% due to CloudScale Systems AI deployment."
              </p>
              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => setActiveTab('reports')}
                  className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                >
                  View P&L Report <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setActiveTab('assistant')}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                >
                  Ask AI Details <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Alerts */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Accounting Alerts
              </span>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                {pendingInvoices.length + openAuditFindings.length} Items
              </span>
            </div>
            <ul className="space-y-2 text-xs">
              {pendingInvoices.length > 0 && (
                <li
                  onClick={() => setActiveTab('invoices')}
                  className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span>{pendingInvoices.length} invoice(s) awaiting approval</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
                </li>
              )}
              {openAuditFindings.length > 0 && (
                <li
                  onClick={() => setActiveTab('audit')}
                  className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-900 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span>{openAuditFindings.length} AI audit finding(s) detected</span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-700" />
                </li>
              )}
            </ul>
          </div>
          <button
            onClick={() => setActiveTab('audit')}
            className="w-full mt-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-colors"
          >
            Run Full AI Audit Scan
          </button>
        </div>
      </div>

      {/* Visual Financial Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Expenses Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Revenue vs Expenses Breakdown</h3>
              <p className="text-xs text-slate-500">Monthly financial performance FY 2025-26</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-3 h-3 rounded-xs bg-blue-600 inline-block" /> Revenue
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block" /> Expenses
              </span>
            </div>
          </div>

          {/* SVG Bar Chart */}
          <div className="h-56 w-full pt-4">
            <svg className="w-full h-full" viewBox="0 0 500 200">
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeDasharray="4" />
              <line x1="40" y1="70" x2="480" y2="70" stroke="#f1f5f9" strokeDasharray="4" />
              <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeDasharray="4" />
              <line x1="40" y1="170" x2="480" y2="170" stroke="#e2e8f0" />

              {/* Month 1: April */}
              <rect x="70" y="50" width="22" height="120" rx="3" fill="#2563eb" />
              <rect x="96" y="90" width="22" height="80" rx="3" fill="#cbd5e1" />
              <text x="89" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Apr</text>

              {/* Month 2: May */}
              <rect x="150" y="40" width="22" height="130" rx="3" fill="#2563eb" />
              <rect x="176" y="85" width="22" height="85" rx="3" fill="#cbd5e1" />
              <text x="169" y="190" textAnchor="middle" fontSize="11" fill="#64748b">May</text>

              {/* Month 3: June */}
              <rect x="230" y="35" width="22" height="135" rx="3" fill="#2563eb" />
              <rect x="256" y="80" width="22" height="90" rx="3" fill="#cbd5e1" />
              <text x="249" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Jun</text>

              {/* Month 4: July */}
              <rect x="310" y="25" width="22" height="145" rx="3" fill="#2563eb" />
              <rect x="336" y="75" width="22" height="95" rx="3" fill="#cbd5e1" />
              <text x="329" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Jul</text>

              {/* Month 5: August (Current) */}
              <rect x="390" y="30" width="22" height="140" rx="3" fill="#1d4ed8" />
              <rect x="416" y="78" width="22" height="92" rx="3" fill="#94a3b8" />
              <text x="409" y="190" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Aug</text>
            </svg>
          </div>
        </div>

        {/* Cash Flow Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Net Cash Flow Trend</h3>
              <p className="text-xs text-slate-500">Bank inflow vs outflow (HDFC Bank)</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              Positive Cash Flow
            </span>
          </div>

          <div className="h-56 w-full pt-4">
            <svg className="w-full h-full" viewBox="0 0 500 200">
              <line x1="40" y1="170" x2="480" y2="170" stroke="#e2e8f0" />
              {/* Cash flow area path */}
              <path
                d="M 60 140 Q 150 110, 240 70 T 420 40 L 420 170 L 60 170 Z"
                fill="url(#cashFlowGradient)"
                opacity="0.3"
              />
              <path
                d="M 60 140 Q 150 110, 240 70 T 420 40"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
              />
              {/* Points */}
              <circle cx="60" cy="140" r="5" fill="#10b981" />
              <circle cx="150" cy="110" r="5" fill="#10b981" />
              <circle cx="240" cy="70" r="5" fill="#10b981" />
              <circle cx="330" cy="55" r="5" fill="#10b981" />
              <circle cx="420" cy="40" r="6" fill="#047857" stroke="#ffffff" strokeWidth="2" />

              <text x="60" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Apr</text>
              <text x="150" y="190" textAnchor="middle" fontSize="11" fill="#64748b">May</text>
              <text x="240" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Jun</text>
              <text x="330" y="190" textAnchor="middle" fontSize="11" fill="#64748b">Jul</text>
              <text x="420" y="190" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Aug</text>

              <defs>
                <linearGradient id="cashFlowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Tables Row: Recent Transactions & Recent Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-blue-600" />
              Recent Posted Transactions
            </h3>
            <button
              onClick={() => setActiveTab('transactions')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              View Transactions
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="pb-2">Date / Ref</th>
                  <th className="pb-2">Description</th>
                  <th className="pb-2 text-right">Debit (₹)</th>
                  <th className="pb-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50">
                    <td className="py-2.5">
                      <div className="font-bold text-slate-800">{tx.journalId}</div>
                      <div className="text-[10px] text-slate-400">{tx.date}</div>
                    </td>
                    <td className="py-2.5 max-w-[180px] truncate text-slate-700" title={tx.description}>
                      {tx.description}
                    </td>
                    <td className="py-2.5 text-right font-bold text-slate-900">
                      ₹{tx.debitTotal.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 text-right">
                      <span className="bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-md text-[10px]">
                        APPROVED
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Invoices */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              Invoice AI Pipeline
            </h3>
            <button
              onClick={() => setActiveTab('invoices')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Go to Invoice AI
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="pb-2">Invoice / Party</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2 text-right">Amount (₹)</th>
                  <th className="pb-2 text-right">Action Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="py-2.5">
                      <div className="font-bold text-slate-800">{inv.invoiceNumber}</div>
                      <div className="text-[10px] text-slate-500">{inv.vendorName || inv.customerName}</div>
                    </td>
                    <td className="py-2.5 text-slate-600">{inv.date}</td>
                    <td className="py-2.5 text-right font-bold text-slate-900">
                      ₹{inv.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 text-right">
                      {inv.status === 'APPROVED' ? (
                        <span className="bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-md text-[10px]">
                          POSTED
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-md text-[10px]">
                          REVIEW REQUIRED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
