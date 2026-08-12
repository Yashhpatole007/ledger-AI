import React, { useState } from 'react';
import { AccountingProvider, useAccounting } from './context/AccountingContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardView } from './components/dashboard/DashboardView';
import { InvoiceAIView } from './components/invoice/InvoiceAIView';
import { TransactionsView } from './components/transactions/TransactionsView';
import { BankReconciliationView } from './components/bank/BankReconciliationView';
import { CustomersView } from './components/customers/CustomersView';
import { VendorsView } from './components/vendors/VendorsView';
import { ChartOfAccountsView } from './components/accounts/ChartOfAccountsView';
import { ReportsView } from './components/reports/ReportsView';
import { AIAssistantView } from './components/assistant/AIAssistantView';
import { AIAuditView } from './components/audit/AIAuditView';
import { DocumentsView } from './components/documents/DocumentsView';
import { SettingsView } from './components/settings/SettingsView';

const MainContent: React.FC = () => {
  const { activeTab } = useAccounting();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100/70 font-sans text-slate-800 antialiased">
      {/* Persistent Left Navigation Sidebar */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Right Stage */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header setMobileOpen={setMobileOpen} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'invoices' && <InvoiceAIView />}
          {activeTab === 'transactions' && <TransactionsView />}
          {activeTab === 'bank' && <BankReconciliationView />}
          {activeTab === 'customers' && <CustomersView />}
          {activeTab === 'vendors' && <VendorsView />}
          {activeTab === 'accounts' && <ChartOfAccountsView />}
          {activeTab === 'reports' && <ReportsView />}
          {activeTab === 'assistant' && <AIAssistantView />}
          {activeTab === 'audit' && <AIAuditView />}
          {activeTab === 'documents' && <DocumentsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AccountingProvider>
      <MainContent />
    </AccountingProvider>
  );
}

export default App;
