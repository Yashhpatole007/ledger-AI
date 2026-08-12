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
  DocumentRecord
} from '../types';

export const INITIAL_COMPANY: Company = {
  id: 'comp-1',
  name: 'Apex Technologies Pvt Ltd',
  gstin: '27AAAAA0000A1Z5',
  address: 'Suite 402, BKC Commercial Tower, Bandra East, Mumbai - 400051',
  phone: '+91 22 6123 4500',
  email: 'finance@apextech.in',
  financialYear: 'FY 2025-26',
  currency: 'INR (₹)',
  taxRegistration: '27AAAAA0000A1Z5'
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@apextech.in',
    role: 'ADMIN',
    avatar: 'RS'
  },
  {
    id: 'usr-2',
    name: 'Priya Patel',
    email: 'priya.patel@apextech.in',
    role: 'ACCOUNTANT',
    avatar: 'PP'
  },
  {
    id: 'usr-3',
    name: 'Amit Verma',
    email: 'amit.verma@apextech.in',
    role: 'VIEWER',
    avatar: 'AV'
  }
];

export const INITIAL_ACCOUNTS: Account[] = [
  // ASSETS
  { id: 'acc-1', code: '1000', name: 'Cash in Hand', type: 'ASSETS', balance: 45000, isActive: true, isSystem: true },
  { id: 'acc-2', code: '1010', name: 'HDFC Bank Primary A/c', type: 'ASSETS', balance: 1800000, isActive: true, isSystem: true },
  { id: 'acc-3', code: '1100', name: 'Accounts Receivable (Trade Debtors)', type: 'ASSETS', balance: 320000, isActive: true, isSystem: true },
  { id: 'acc-12', code: '1210', name: 'Input CGST A/c', type: 'ASSETS', balance: 28500, isActive: true, isSystem: true },
  { id: 'acc-13', code: '1220', name: 'Input SGST A/c', type: 'ASSETS', balance: 28500, isActive: true, isSystem: true },
  { id: 'acc-14', code: '1230', name: 'Input IGST A/c', type: 'ASSETS', balance: 42000, isActive: true, isSystem: true },
  { id: 'acc-15', code: '1500', name: 'Office Equipment & Computers', type: 'ASSETS', balance: 350000, isActive: true, isSystem: true },

  // LIABILITIES
  { id: 'acc-20', code: '2000', name: 'Accounts Payable (Trade Creditors)', type: 'LIABILITIES', balance: 185000, isActive: true, isSystem: true },
  { id: 'acc-25', code: '2200', name: 'Output CGST A/c', type: 'LIABILITIES', balance: 31500, isActive: true, isSystem: true },
  { id: 'acc-26', code: '2210', name: 'Output SGST A/c', type: 'LIABILITIES', balance: 31500, isActive: true, isSystem: true },
  { id: 'acc-27', code: '2220', name: 'Output IGST A/c', type: 'LIABILITIES', balance: 54000, isActive: true, isSystem: true },
  { id: 'acc-28', code: '2300', name: 'TDS Payable', type: 'LIABILITIES', balance: 12500, isActive: true, isSystem: true },

  // EQUITY
  { id: 'acc-30', code: '3000', name: 'Owner Share Capital', type: 'EQUITY', balance: 1500000, isActive: true, isSystem: true },
  { id: 'acc-31', code: '3100', name: 'Retained Earnings', type: 'EQUITY', balance: 838000, isActive: true, isSystem: true },

  // REVENUE
  { id: 'acc-40', code: '4000', name: 'Software Product Sales', type: 'REVENUE', balance: 840000, isActive: true, isSystem: true },
  { id: 'acc-41', code: '4100', name: 'IT Consulting & Services', type: 'REVENUE', balance: 400000, isActive: true, isSystem: true },

  // EXPENSES
  { id: 'acc-50', code: '5000', name: 'Office Rent & Maintenance', type: 'EXPENSES', balance: 120000, isActive: true, isSystem: true },
  { id: 'acc-51', code: '5100', name: 'Software & Hosting Expenses', type: 'EXPENSES', balance: 185000, isActive: true, isSystem: true },
  { id: 'acc-52', code: '5200', name: 'Salaries & Staff Benefits', type: 'EXPENSES', balance: 380000, isActive: true, isSystem: true },
  { id: 'acc-53', code: '5300', name: 'Office Supplies & Utilities', type: 'EXPENSES', balance: 45000, isActive: true, isSystem: true },
  { id: 'acc-54', code: '5400', name: 'Transportation & Logistics', type: 'EXPENSES', balance: 50000, isActive: true, isSystem: true }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Bharat Retail Dynamics Pvt Ltd',
    gstin: '27AABCB8810H1ZP',
    address: 'Nariman Point, Mumbai, Maharashtra 400021',
    phone: '+91 22 2202 4410',
    email: 'accounts@bharatretail.co.in',
    creditLimit: 500000,
    paymentTerms: 'Net 30',
    openingBalance: 0,
    currentBalance: 125000,
    overdueBalance: 45000
  },
  {
    id: 'cust-2',
    name: 'Zenith Logistics Solutions',
    gstin: '27AAACZ1092B1Z8',
    address: 'Vashi Sector 17, Navi Mumbai 400703',
    phone: '+91 22 2789 1011',
    email: 'finance@zenithlogistics.in',
    creditLimit: 300000,
    paymentTerms: 'Net 15',
    openingBalance: 0,
    currentBalance: 85000,
    overdueBalance: 0
  },
  {
    id: 'cust-3',
    name: 'Vanguard Retail Enterprises',
    gstin: '36AAACV9081E1Z3',
    address: 'Hitec City, Hyderabad, Telangana 500081',
    phone: '+91 40 4010 2000',
    email: 'billing@vanguard.co.in',
    creditLimit: 400000,
    paymentTerms: 'Net 30',
    openingBalance: 0,
    currentBalance: 110000,
    overdueBalance: 30000
  },
  {
    id: 'cust-4',
    name: 'Kaveri Infotech Solutions',
    gstin: '29AAACK1102A1Z4',
    address: 'Indiranagar, Bengaluru, Karnataka 560038',
    phone: '+91 80 2520 8899',
    email: 'ap@kaveriinfotech.in',
    creditLimit: 600000,
    paymentTerms: 'Net 45',
    openingBalance: 0,
    currentBalance: 0,
    overdueBalance: 0
  }
];

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'vend-1',
    name: 'ABC Digital Equipment Ltd',
    gstin: '27AABCA1234F1Z9',
    address: 'Andheri East, Mumbai, Maharashtra 400069',
    phone: '+91 22 4910 8800',
    email: 'billing@abcdigital.in',
    paymentTerms: 'Net 14',
    openingBalance: 0,
    currentBalance: 59000
  },
  {
    id: 'vend-2',
    name: 'CloudScale Systems India Pvt Ltd',
    gstin: '29AAACC8890K1ZP',
    address: 'Cyber City, Bengaluru, Karnataka 560103',
    phone: '+91 80 4088 9911',
    email: 'invoicing@cloudscale.in',
    paymentTerms: 'Due on Receipt',
    openingBalance: 0,
    currentBalance: 118000
  },
  {
    id: 'vend-3',
    name: 'Metro Commercial Real Estate',
    gstin: '27AAACM4490D1Z2',
    address: 'BKC Plaza, Mumbai, Maharashtra 400051',
    phone: '+91 22 6700 3344',
    email: 'rentals@metrocre.com',
    paymentTerms: 'Net 10',
    openingBalance: 0,
    currentBalance: 0
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-101',
    invoiceNumber: 'INV-2025-8842',
    vendorName: 'ABC Digital Equipment Ltd',
    vendorGstin: '27AABCA1234F1Z9',
    type: 'PAYABLE',
    date: '2026-07-14',
    dueDate: '2026-07-28',
    totalAmount: 59000,
    taxAmount: 9000,
    status: 'APPROVED',
    createdAt: '2026-07-14T10:30:00Z',
    postedJournalId: 'je-101'
  },
  {
    id: 'inv-102',
    invoiceNumber: 'CS-IN-90812',
    vendorName: 'CloudScale Systems India Pvt Ltd',
    vendorGstin: '29AAACC8890K1ZP',
    type: 'PAYABLE',
    date: '2026-08-01',
    dueDate: '2026-08-15',
    totalAmount: 118000,
    taxAmount: 18000,
    status: 'PENDING',
    createdAt: '2026-08-01T14:15:00Z'
  },
  {
    id: 'inv-103',
    invoiceNumber: 'SALES-2026-041',
    customerName: 'Bharat Retail Dynamics Pvt Ltd',
    customerGstin: '27AABCB8810H1ZP',
    type: 'RECEIVABLE',
    date: '2026-07-20',
    dueDate: '2026-08-20',
    totalAmount: 125000,
    taxAmount: 19068,
    status: 'APPROVED',
    createdAt: '2026-07-20T09:00:00Z',
    postedJournalId: 'je-102'
  }
];

export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'je-101',
    journalId: 'JE-2026-001',
    date: '2026-07-14',
    reference: 'INV-2025-8842',
    description: 'Purchase of 2 Dell 4K Monitors from ABC Digital Equipment Ltd',
    status: 'APPROVED',
    createdBy: 'Priya Patel',
    approvedBy: 'Rajesh Sharma',
    createdAt: '2026-07-14T10:35:00Z',
    approvalTimestamp: '2026-07-14T11:00:00Z',
    sourceInvoiceId: 'inv-101',
    debitTotal: 59000,
    creditTotal: 59000,
    lines: [
      { id: 'jl-1', accountId: 'acc-15', accountCode: '1500', accountName: 'Office Equipment', debit: 50000, credit: 0 },
      { id: 'jl-2', accountId: 'acc-12', accountCode: '1210', accountName: 'Input CGST A/c', debit: 4500, credit: 0 },
      { id: 'jl-3', accountId: 'acc-13', accountCode: '1220', accountName: 'Input SGST A/c', debit: 4500, credit: 0 },
      { id: 'jl-4', accountId: 'acc-20', accountCode: '2000', accountName: 'Accounts Payable', debit: 0, credit: 59000 }
    ]
  },
  {
    id: 'je-102',
    journalId: 'JE-2026-002',
    date: '2026-07-20',
    reference: 'SALES-2026-041',
    description: 'Software Solution License implementation for Bharat Retail Dynamics',
    status: 'APPROVED',
    createdBy: 'Priya Patel',
    approvedBy: 'Rajesh Sharma',
    createdAt: '2026-07-20T09:10:00Z',
    approvalTimestamp: '2026-07-20T10:00:00Z',
    sourceInvoiceId: 'inv-103',
    debitTotal: 125000,
    creditTotal: 125000,
    lines: [
      { id: 'jl-5', accountId: 'acc-3', accountCode: '1100', accountName: 'Accounts Receivable', debit: 125000, credit: 0 },
      { id: 'jl-6', accountId: 'acc-40', accountCode: '4000', accountName: 'Software Product Sales', debit: 0, credit: 105932 },
      { id: 'jl-7', accountId: 'acc-25', accountCode: '2200', accountName: 'Output CGST A/c', debit: 0, credit: 9534 },
      { id: 'jl-8', accountId: 'acc-26', accountCode: '2210', accountName: 'Output SGST A/c', debit: 0, credit: 9534 }
    ]
  }
];

export const INITIAL_BANK_TRANSACTIONS: BankTransaction[] = [
  {
    id: 'bt-1',
    date: '2026-07-25',
    description: 'NEFT CR-BHARAT RETAIL DYNAMICS-INVOICE SALES-041',
    referenceNumber: 'NEFT781920391',
    type: 'CREDIT',
    amount: 75000,
    balance: 1875000,
    matchStatus: 'MATCHED',
    matchedJournalId: 'je-102',
    matchedEntityName: 'Bharat Retail Dynamics Pvt Ltd',
    confidenceScore: 98
  },
  {
    id: 'bt-2',
    date: '2026-07-29',
    description: 'RTGS DR-ABC DIGITAL EQUIPMENT LTD INV-2025-8842',
    referenceNumber: 'RTGS99210291',
    type: 'DEBIT',
    amount: 59000,
    balance: 1816000,
    matchStatus: 'MATCHED',
    matchedJournalId: 'je-101',
    matchedEntityName: 'ABC Digital Equipment Ltd',
    confidenceScore: 99
  },
  {
    id: 'bt-3',
    date: '2026-08-02',
    description: 'NEFT CR-ZENITH LOGISTICS SOLUTIONS ADVANCE',
    referenceNumber: 'NEFT88129031',
    type: 'CREDIT',
    amount: 85000,
    balance: 1901000,
    matchStatus: 'POSSIBLE_MATCH',
    matchedEntityName: 'Zenith Logistics Solutions',
    confidenceScore: 84
  },
  {
    id: 'bt-4',
    date: '2026-08-05',
    description: 'ACH DR-METRO COMMERCIAL REAL ESTATE RENT AUG',
    referenceNumber: 'ACH11029311',
    type: 'DEBIT',
    amount: 60000,
    balance: 1841000,
    matchStatus: 'UNMATCHED',
    confidenceScore: 0
  },
  {
    id: 'bt-5',
    date: '2026-08-08',
    description: 'IMPS DR-LOCAL OFFICE STATIONERY DEPOT',
    referenceNumber: 'IMPS44910212',
    type: 'DEBIT',
    amount: 14500,
    balance: 1826500,
    matchStatus: 'UNMATCHED',
    confidenceScore: 0
  }
];

export const INITIAL_AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'af-1',
    severity: 'CRITICAL',
    title: 'Possible Duplicate Invoice Detection',
    affectedTransactionRef: 'INV-2025-8842 & INV-2025-8849',
    reason: 'Two invoices uploaded with identical vendor (ABC Digital Equipment Ltd), same amount (₹59,000), and overlapping line item descriptions.',
    confidence: 94,
    recommendedAction: 'Compare both invoices, mark duplicate if redundant, and reject secondary posting.',
    status: 'OPEN',
    createdAt: '2026-08-08T09:30:00Z'
  },
  {
    id: 'af-2',
    severity: 'WARNING',
    title: 'Unreconciled Large Cash Outflow',
    affectedTransactionRef: 'ACH11029311 (₹60,000)',
    reason: 'Bank statement contains ₹60,000 debit to Metro Commercial Real Estate without an approved ledger journal entry or source bill.',
    confidence: 88,
    recommendedAction: 'Obtain monthly rent invoice from Metro Commercial Real Estate and create matching voucher entry.',
    status: 'OPEN',
    createdAt: '2026-08-06T14:10:00Z'
  },
  {
    id: 'af-3',
    severity: 'INFO',
    title: 'Inter-State GST Input Credit Notice',
    affectedTransactionRef: 'CS-IN-90812 (CloudScale)',
    reason: 'Inter-State transaction with IGST ₹18,000. Ensure GSTR-2B compliance before filing monthly return.',
    confidence: 99,
    recommendedAction: 'Verify vendor GSTR-1 filing status on GST portal.',
    status: 'OPEN',
    createdAt: '2026-08-02T11:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    type: 'CRITICAL',
    title: 'Invoice Review Required',
    message: '1 pending invoice (CloudScale Systems ₹1,18,000) awaits accountant verification and approval.',
    timestamp: '10 mins ago',
    read: false,
    linkTab: 'invoices'
  },
  {
    id: 'notif-2',
    type: 'WARNING',
    title: 'Bank Reconciliation Alert',
    message: '2 bank transactions (Total ₹74,500) remain unmatched in HDFC Bank A/c statement.',
    timestamp: '1 hour ago',
    read: false,
    linkTab: 'bank'
  },
  {
    id: 'notif-3',
    type: 'INFO',
    title: 'Overdue Receivables',
    message: '₹45,000 in receivables from Bharat Retail Dynamics is past 30 days due date.',
    timestamp: '3 hours ago',
    read: false,
    linkTab: 'customers'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'log-1',
    user: 'Rajesh Sharma',
    action: 'Approved Journal Entry',
    record: 'JE-2026-001 (₹59,000)',
    oldValue: 'Status: PENDING_REVIEW',
    newValue: 'Status: APPROVED',
    timestamp: '2026-07-14 11:00 AM'
  },
  {
    id: 'log-2',
    user: 'Priya Patel',
    action: 'Created Invoice Extracted Record',
    record: 'INV-2025-8842 (ABC Digital)',
    newValue: 'Total ₹59,000 extracted via Gemini AI',
    timestamp: '2026-07-14 10:30 AM'
  }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc-1',
    name: 'ABC_Digital_INV-8842.pdf',
    type: 'Invoice',
    uploadDate: '2026-07-14',
    linkedTransactionRef: 'INV-2025-8842',
    processingStatus: 'PROCESSED',
    aiConfidence: 98,
    validationStatus: 'GREEN',
    fileSize: '1.2 MB'
  },
  {
    id: 'doc-2',
    name: 'CloudScale_CS-IN-90812.pdf',
    type: 'Invoice',
    uploadDate: '2026-08-01',
    linkedTransactionRef: 'CS-IN-90812',
    processingStatus: 'PROCESSED',
    aiConfidence: 99,
    validationStatus: 'YELLOW',
    fileSize: '840 KB'
  },
  {
    id: 'doc-3',
    name: 'HDFC_Bank_Statement_July2026.csv',
    type: 'Bank Statement',
    uploadDate: '2026-08-02',
    linkedTransactionRef: 'HDFC Statement Jul-2026',
    processingStatus: 'PROCESSED',
    aiConfidence: 96,
    validationStatus: 'GREEN',
    fileSize: '450 KB'
  }
];
