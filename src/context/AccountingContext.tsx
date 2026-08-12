import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Company,
  User,
  Account,
  Customer,
  Vendor,
  Invoice,
  JournalEntry,
  BankTransaction,
  AuditFinding,
  AppNotification,
  AuditLogItem,
  DocumentRecord,
  SuggestedJournalEntry
} from '../types';
import {
  INITIAL_COMPANY,
  INITIAL_USERS,
  INITIAL_ACCOUNTS,
  INITIAL_CUSTOMERS,
  INITIAL_VENDORS,
  INITIAL_INVOICES,
  INITIAL_JOURNAL_ENTRIES,
  INITIAL_BANK_TRANSACTIONS,
  INITIAL_AUDIT_FINDINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_DOCUMENTS
} from '../data/initialData';

interface AccountingContextType {
  company: Company;
  setCompany: React.Dispatch<React.SetStateAction<Company>>;
  user: User;
  users: User[];
  setCurrentUser: (userId: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  financialYear: string;
  setFinancialYear: (fy: string) => void;
  accounts: Account[];
  customers: Customer[];
  vendors: Vendor[];
  invoices: Invoice[];
  journalEntries: JournalEntry[];
  bankTransactions: BankTransaction[];
  auditFindings: AuditFinding[];
  notifications: AppNotification[];
  auditLogs: AuditLogItem[];
  documents: DocumentRecord[];

  // Core Actions
  approveInvoiceAndPostEntry: (invoiceId: string, entryOverride?: SuggestedJournalEntry) => { success: boolean; message: string };
  rejectInvoice: (invoiceId: string) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  
  postJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => { success: boolean; message: string };
  approveJournalEntry: (id: string) => void;
  rejectJournalEntry: (id: string) => void;

  addAccount: (account: Omit<Account, 'id' | 'balance'>) => void;
  updateAccount: (id: string, updates: Partial<Account>) => void;
  deactivateAccount: (id: string) => { success: boolean; message: string };

  matchBankTransaction: (bankTxId: string, matchedJournalId?: string) => void;
  createJournalFromBankTx: (bankTx: BankTransaction, accountId: string) => void;

  resolveAuditFinding: (id: string, action: 'RESOLVED' | 'IGNORED') => void;
  addCustomer: (cust: Omit<Customer, 'id' | 'currentBalance' | 'overdueBalance'>) => void;
  addVendor: (vend: Omit<Vendor, 'id' | 'currentBalance'>) => void;

  markNotificationRead: (id: string) => void;
  addDocument: (doc: DocumentRecord) => void;
  resetDemoData: () => void;
}

const AccountingContext = createContext<AccountingContextType | undefined>(undefined);

export const AccountingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [company, setCompany] = useState<Company>(INITIAL_COMPANY);
  const [users] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[1]); // Default Senior Accountant (Priya Patel)
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [financialYear, setFinancialYear] = useState<string>('FY 2025-26');

  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(INITIAL_JOURNAL_ENTRIES);
  const [bankTransactions, setBankTransactions] = useState<BankTransaction[]>(INITIAL_BANK_TRANSACTIONS);
  const [auditFindings, setAuditFindings] = useState<AuditFinding[]>(INITIAL_AUDIT_FINDINGS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [documents, setDocuments] = useState<DocumentRecord[]>(INITIAL_DOCUMENTS);

  const addAuditLog = (action: string, record: string, oldValue?: string, newValue?: string) => {
    const logItem: AuditLogItem = {
      id: `log-${Date.now()}`,
      user: currentUser.name,
      action,
      record,
      oldValue,
      newValue,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs((prev) => [logItem, ...prev]);
  };

  const handleSetCurrentUser = (userId: string) => {
    const found = users.find((u) => u.id === userId);
    if (found) {
      setCurrentUser(found);
      addAuditLog('User Role Switch', `Switched active user to ${found.name} (${found.role})`);
    }
  };

  // Helper to re-calculate account balances from ALL APPROVED journal entries
  const recalculateBalancesFromLedger = (entries: JournalEntry[], baseAccounts: Account[]) => {
    const balanceMap: Record<string, number> = {};
    baseAccounts.forEach((acc) => {
      balanceMap[acc.id] = 0;
    });

    entries
      .filter((e) => e.status === 'APPROVED')
      .forEach((e) => {
        e.lines.forEach((line) => {
          if (!balanceMap[line.accountId]) {
            balanceMap[line.accountId] = 0;
          }
          // Debit increases Assets & Expenses, Credit increases Liabilities, Equity & Revenue
          const acc = baseAccounts.find((a) => a.id === line.accountId);
          if (acc) {
            if (acc.type === 'ASSETS' || acc.type === 'EXPENSES') {
              balanceMap[line.accountId] += line.debit - line.credit;
            } else {
              balanceMap[line.accountId] += line.credit - line.debit;
            }
          }
        });
      });

    return baseAccounts.map((acc) => ({
      ...acc,
      balance: Math.max(0, balanceMap[acc.id] ?? acc.balance)
    }));
  };

  // Approve Invoice & Post Journal Entry
  const approveInvoiceAndPostEntry = (invoiceId: string, entryOverride?: SuggestedJournalEntry) => {
    const inv = invoices.find((i) => i.id === invoiceId);
    if (!inv) return { success: false, message: 'Invoice not found.' };

    const entryToPost = entryOverride || inv.suggestedEntry;
    if (!entryToPost || !entryToPost.lines || entryToPost.lines.length === 0) {
      return { success: false, message: 'No accounting journal suggestion available for this invoice.' };
    }

    if (!entryToPost.isBalanced || Math.abs(entryToPost.debitTotal - entryToPost.creditTotal) > 0.01) {
      return { success: false, message: 'Accounting entry is UNBALANCED. Total Debits must equal Total Credits.' };
    }

    const journalRef = `JE-${Date.now().toString().slice(-4)}`;
    const newJournal: JournalEntry = {
      id: `je-${Date.now()}`,
      journalId: journalRef,
      date: inv.date || new Date().toISOString().split('T')[0],
      reference: inv.invoiceNumber,
      description: `${inv.type === 'PAYABLE' ? 'Purchase Bill' : 'Sales Invoice'} posted for ${inv.vendorName || inv.customerName}`,
      lines: entryToPost.lines,
      debitTotal: entryToPost.debitTotal,
      creditTotal: entryToPost.creditTotal,
      status: 'APPROVED',
      createdBy: currentUser.name,
      approvedBy: currentUser.name,
      createdAt: new Date().toISOString(),
      approvalTimestamp: new Date().toISOString(),
      sourceInvoiceId: inv.id
    };

    const updatedJournals = [newJournal, ...journalEntries];
    setJournalEntries(updatedJournals);

    // Update invoice status
    setInvoices((prev) =>
      prev.map((i) =>
        i.id === invoiceId
          ? { ...i, status: 'APPROVED', postedJournalId: newJournal.id }
          : i
      )
    );

    // Update linked document record if exists
    setDocuments((prev) =>
      prev.map((d) =>
        d.linkedTransactionRef === inv.invoiceNumber
          ? { ...d, processingStatus: 'PROCESSED', validationStatus: 'GREEN' }
          : d
      )
    );

    // Update account balances
    setAccounts((prev) => recalculateBalancesFromLedger(updatedJournals, prev));

    addAuditLog('Approved & Posted Invoice Entry', `${inv.invoiceNumber} (₹${inv.totalAmount.toLocaleString('en-IN')})`, 'Status: PENDING', `Posted ${journalRef}`);

    return { success: true, message: `Journal Entry ${journalRef} posted successfully to Ledger!` };
  };

  const rejectInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === invoiceId ? { ...i, status: 'REJECTED' } : i))
    );
    addAuditLog('Rejected Invoice', invoiceId, 'Status: PENDING', 'Status: REJECTED');
  };

  const addInvoice = (invoice: Invoice) => {
    setInvoices((prev) => [invoice, ...prev]);
    addAuditLog('Added Invoice', invoice.invoiceNumber, '', `Total ₹${invoice.totalAmount}`);
  };

  const updateInvoice = (id: string, updates: Partial<Invoice>) => {
    setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const postJournalEntry = (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    if (Math.abs(entry.debitTotal - entry.creditTotal) > 0.01) {
      return { success: false, message: 'Unbalanced journal entry! Debits must equal Credits.' };
    }

    const newJournal: JournalEntry = {
      ...entry,
      id: `je-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'APPROVED',
      createdBy: currentUser.name,
      approvedBy: currentUser.name,
      approvalTimestamp: new Date().toISOString()
    };

    const updatedJournals = [newJournal, ...journalEntries];
    setJournalEntries(updatedJournals);
    setAccounts((prev) => recalculateBalancesFromLedger(updatedJournals, prev));

    addAuditLog('Posted Manual Journal Entry', newJournal.journalId, '', `Debits ₹${newJournal.debitTotal}`);
    return { success: true, message: `Journal entry ${newJournal.journalId} posted successfully!` };
  };

  const approveJournalEntry = (id: string) => {
    const updated = journalEntries.map((e) =>
      e.id === id
        ? {
            ...e,
            status: 'APPROVED' as const,
            approvedBy: currentUser.name,
            approvalTimestamp: new Date().toISOString()
          }
        : e
    );
    setJournalEntries(updated);
    setAccounts((prev) => recalculateBalancesFromLedger(updated, prev));
    addAuditLog('Approved Journal Entry', id);
  };

  const rejectJournalEntry = (id: string) => {
    setJournalEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: 'REJECTED' as const } : e))
    );
    addAuditLog('Rejected Journal Entry', id);
  };

  const addAccount = (acc: Omit<Account, 'id' | 'balance'>) => {
    const newAcc: Account = {
      ...acc,
      id: `acc-${Date.now()}`,
      balance: 0,
      isActive: true
    };
    setAccounts((prev) => [...prev, newAcc]);
    addAuditLog('Created Account', `${newAcc.code} - ${newAcc.name}`);
  };

  const updateAccount = (id: string, updates: Partial<Account>) => {
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const deactivateAccount = (id: string) => {
    const hasTransactions = journalEntries.some((e) =>
      e.lines.some((l) => l.accountId === id)
    );
    if (hasTransactions) {
      return { success: false, message: 'Cannot delete or deactivate account that has posted transactions in ledger.' };
    }
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, isActive: false } : a)));
    addAuditLog('Deactivated Account', id);
    return { success: true, message: 'Account deactivated successfully.' };
  };

  const matchBankTransaction = (bankTxId: string, matchedJournalId?: string) => {
    setBankTransactions((prev) =>
      prev.map((tx) =>
        tx.id === bankTxId
          ? {
              ...tx,
              matchStatus: 'MATCHED',
              matchedJournalId: matchedJournalId || 'je-101',
              confidenceScore: 100
            }
          : tx
      )
    );
    addAuditLog('Reconciled Bank Transaction', bankTxId, 'Status: UNMATCHED', 'Status: MATCHED');
  };

  const createJournalFromBankTx = (bankTx: BankTransaction, accountId: string) => {
    const targetAccount = accounts.find((a) => a.id === accountId);
    const bankAccount = accounts.find((a) => a.code === '1010'); // HDFC Bank

    if (!targetAccount || !bankAccount) return;

    const isDebit = bankTx.type === 'DEBIT';
    const lines = isDebit
      ? [
          { id: 'l1', accountId: targetAccount.id, accountCode: targetAccount.code, accountName: targetAccount.name, debit: bankTx.amount, credit: 0 },
          { id: 'l2', accountId: bankAccount.id, accountCode: bankAccount.code, accountName: bankAccount.name, debit: 0, credit: bankTx.amount }
        ]
      : [
          { id: 'l1', accountId: bankAccount.id, accountCode: bankAccount.code, accountName: bankAccount.name, debit: bankTx.amount, credit: 0 },
          { id: 'l2', accountId: targetAccount.id, accountCode: targetAccount.code, accountName: targetAccount.name, debit: 0, credit: bankTx.amount }
        ];

    const journalRef = `JE-BANK-${Date.now().toString().slice(-4)}`;
    const newJournal: JournalEntry = {
      id: `je-${Date.now()}`,
      journalId: journalRef,
      date: bankTx.date,
      reference: bankTx.referenceNumber,
      description: `Bank Reconciliation Entry: ${bankTx.description}`,
      lines,
      debitTotal: bankTx.amount,
      creditTotal: bankTx.amount,
      status: 'APPROVED',
      createdBy: currentUser.name,
      approvedBy: currentUser.name,
      createdAt: new Date().toISOString(),
      approvalTimestamp: new Date().toISOString()
    };

    const updatedJournals = [newJournal, ...journalEntries];
    setJournalEntries(updatedJournals);
    setAccounts((prev) => recalculateBalancesFromLedger(updatedJournals, prev));

    setBankTransactions((prev) =>
      prev.map((bt) =>
        bt.id === bankTx.id
          ? { ...bt, matchStatus: 'MATCHED', matchedJournalId: newJournal.id, confidenceScore: 100 }
          : bt
      )
    );

    addAuditLog('Created Journal Entry from Bank Tx', bankTx.referenceNumber, '', `Posted ${journalRef}`);
  };

  const resolveAuditFinding = (id: string, action: 'RESOLVED' | 'IGNORED') => {
    setAuditFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: action } : f))
    );
    addAuditLog('Resolved Audit Finding', id, 'Status: OPEN', `Status: ${action}`);
  };

  const addCustomer = (cust: Omit<Customer, 'id' | 'currentBalance' | 'overdueBalance'>) => {
    const newCust: Customer = {
      ...cust,
      id: `cust-${Date.now()}`,
      currentBalance: cust.openingBalance || 0,
      overdueBalance: 0
    };
    setCustomers((prev) => [...prev, newCust]);
    addAuditLog('Added Customer', newCust.name);
  };

  const addVendor = (vend: Omit<Vendor, 'id' | 'currentBalance'>) => {
    const newVend: Vendor = {
      ...vend,
      id: `vend-${Date.now()}`,
      currentBalance: vend.openingBalance || 0
    };
    setVendors((prev) => [...prev, newVend]);
    addAuditLog('Added Vendor', newVend.name);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const addDocument = (doc: DocumentRecord) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const resetDemoData = () => {
    setCompany(INITIAL_COMPANY);
    setAccounts(INITIAL_ACCOUNTS);
    setCustomers(INITIAL_CUSTOMERS);
    setVendors(INITIAL_VENDORS);
    setInvoices(INITIAL_INVOICES);
    setJournalEntries(INITIAL_JOURNAL_ENTRIES);
    setBankTransactions(INITIAL_BANK_TRANSACTIONS);
    setAuditFindings(INITIAL_AUDIT_FINDINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setDocuments(INITIAL_DOCUMENTS);
    addAuditLog('Reset System Demo Data', 'All modules restored to initial state');
  };

  return (
    <AccountingContext.Provider
      value={{
        company,
        setCompany,
        user: currentUser,
        users,
        setCurrentUser: handleSetCurrentUser,
        activeTab,
        setActiveTab,
        financialYear,
        setFinancialYear,
        accounts,
        customers,
        vendors,
        invoices,
        journalEntries,
        bankTransactions,
        auditFindings,
        notifications,
        auditLogs,
        documents,

        approveInvoiceAndPostEntry,
        rejectInvoice,
        addInvoice,
        updateInvoice,
        postJournalEntry,
        approveJournalEntry,
        rejectJournalEntry,
        addAccount,
        updateAccount,
        deactivateAccount,
        matchBankTransaction,
        createJournalFromBankTx,
        resolveAuditFinding,
        addCustomer,
        addVendor,
        markNotificationRead,
        addDocument,
        resetDemoData
      }}
    >
      {children}
    </AccountingContext.Provider>
  );
};

export const useAccounting = () => {
  const context = useContext(AccountingContext);
  if (!context) {
    throw new Error('useAccounting must be used within an AccountingProvider');
  }
  return context;
};
