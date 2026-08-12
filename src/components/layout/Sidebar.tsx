import React from 'react';
import {
  LayoutDashboard,
  Receipt,
  FileText,
  Building2,
  Users,
  Store,
  BookOpen,
  BarChart3,
  Bot,
  ShieldCheck,
  FolderArchive,
  Settings,
  Sparkles,
  X
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { activeTab, setActiveTab, invoices, bankTransactions, auditFindings } = useAccounting();

  const pendingInvoices = invoices.filter((i) => i.status === 'PENDING').length;
  const unmatchedBank = bankTransactions.filter((b) => b.matchStatus === 'UNMATCHED').length;
  const criticalAudit = auditFindings.filter((f) => f.status === 'OPEN' && f.severity === 'CRITICAL').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'invoices', label: 'Invoices (Invoice AI)', icon: FileText, badge: pendingInvoices > 0 ? pendingInvoices : undefined, badgeColor: 'bg-amber-100 text-amber-800 font-semibold' },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'bank', label: 'Bank Reconciliation', icon: Building2, badge: unmatchedBank > 0 ? unmatchedBank : undefined, badgeColor: 'bg-blue-100 text-blue-800 font-semibold' },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'vendors', label: 'Vendors', icon: Store },
    { id: 'accounts', label: 'Chart of Accounts', icon: BookOpen },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'assistant', label: 'AI Assistant', icon: Bot, isAi: true },
    { id: 'audit', label: 'AI Audit', icon: ShieldCheck, badge: criticalAudit > 0 ? criticalAudit : undefined, badgeColor: 'bg-rose-100 text-rose-800 font-semibold', isAi: true },
    { id: 'documents', label: 'Documents', icon: FolderArchive },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 w-64 border-r border-slate-800">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
            <Sparkles className="w-5 h-5 text-blue-100" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg text-white tracking-tight">LedgerAI</span>
              <span className="text-[10px] font-semibold tracking-wide bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Smart Accounting SaaS</p>
          </div>
        </div>
        {mobileOpen && (
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Core Navigation
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-white' : item.isAi ? 'text-indigo-400' : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* AI Assistant Banner */}
      <div className="p-3 m-3 bg-gradient-to-br from-slate-800 to-slate-800/60 rounded-xl border border-slate-700/60">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold text-white">Ask LedgerAI</span>
        </div>
        <p className="text-[11px] text-slate-400 mb-2.5 leading-relaxed">
          Ask questions about your ledger in plain English or Hindi.
        </p>
        <button
          onClick={() => handleNavClick('assistant')}
          className="w-full text-xs font-medium bg-blue-600/90 hover:bg-blue-600 text-white py-1.5 rounded-md transition-colors"
        >
          Open Assistant
        </button>
      </div>

      {/* Demo Data Tag */}
      <div className="px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 font-medium text-amber-400">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          DEMO MODE
        </span>
        <span className="text-[11px] text-slate-400">v2.5.0</span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0 z-30">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10">{navContent}</div>
        </div>
      )}
    </>
  );
};
