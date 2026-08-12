export type Role = 'ADMIN' | 'ACCOUNTANT' | 'VIEWER';

export type AccountType = 'ASSETS' | 'LIABILITIES' | 'EQUITY' | 'REVENUE' | 'EXPENSES';

export type JournalStatus = 'DRAFT' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export type ValidationSeverity = 'GREEN' | 'YELLOW' | 'RED';

export type AuditSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export type BankMatchStatus = 'MATCHED' | 'POSSIBLE_MATCH' | 'UNMATCHED' | 'AMOUNT_MISMATCH';

export type DocumentType = 'Invoice' | 'Receipt' | 'Bank Statement' | 'Purchase Order' | 'Credit Note' | 'Debit Note' | 'Other';

export interface Company {
  id: string;
  name: string;
  gstin: string;
  address: string;
  phone: string;
  email: string;
  financialYear: string;
  currency: string;
  taxRegistration: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  subType?: string;
  balance: number;
  isActive: boolean;
  isSystem?: boolean;
}

export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac: string;
  quantity: number;
  unit: string;
  rate: number;
  discount: number;
  taxableValue: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalAmount: number;
}

export interface InvoiceExtractedData {
  vendorName: string;
  vendorAddress: string;
  vendorGstin: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  poNumber?: string;
  placeOfSupply: string;
  items: InvoiceItem[];
  taxableTotal: number;
  cgstTotal: number;
  sgstTotal: number;
  igstTotal: number;
  cessTotal: number;
  totalTax: number;
  invoiceTotal: number;
  paymentTerms?: string;
  bankDetails?: string;
  confidenceScores: Record<string, number>;
}

export interface InvoiceValidationItem {
  field: string;
  severity: ValidationSeverity;
  message: string;
}

export interface JournalLine {
  id: string;
  accountId: string;
  accountName: string;
  accountCode: string;
  debit: number;
  credit: number;
  description?: string;
}

export interface SuggestedJournalEntry {
  transactionType: string;
  lines: JournalLine[];
  debitTotal: number;
  creditTotal: number;
  isBalanced: boolean;
  explanation: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  vendorName?: string;
  vendorGstin?: string;
  customerName?: string;
  customerGstin?: string;
  type: 'PAYABLE' | 'RECEIVABLE';
  date: string;
  dueDate: string;
  totalAmount: number;
  taxAmount: number;
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'PAID' | 'REJECTED';
  documentUrl?: string;
  extractedData?: InvoiceExtractedData;
  validationItems?: InvoiceValidationItem[];
  suggestedEntry?: SuggestedJournalEntry;
  postedJournalId?: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  journalId: string;
  date: string;
  reference: string;
  description: string;
  lines: JournalLine[];
  debitTotal: number;
  creditTotal: number;
  status: JournalStatus;
  createdBy: string;
  approvedBy?: string;
  createdAt: string;
  approvalTimestamp?: string;
  sourceInvoiceId?: string;
}

export interface BankTransaction {
  id: string;
  date: string;
  description: string;
  referenceNumber: string;
  type: 'DEBIT' | 'CREDIT';
  amount: number;
  balance: number;
  matchStatus: BankMatchStatus;
  matchedJournalId?: string;
  matchedEntityName?: string;
  confidenceScore?: number;
}

export interface Customer {
  id: string;
  name: string;
  gstin: string;
  address: string;
  phone: string;
  email: string;
  creditLimit: number;
  paymentTerms: string;
  openingBalance: number;
  currentBalance: number;
  overdueBalance: number;
}

export interface Vendor {
  id: string;
  name: string;
  gstin: string;
  address: string;
  phone: string;
  email: string;
  paymentTerms: string;
  openingBalance: number;
  currentBalance: number;
}

export interface AuditFinding {
  id: string;
  severity: AuditSeverity;
  title: string;
  affectedTransactionRef: string;
  reason: string;
  confidence: number;
  recommendedAction: string;
  status: 'OPEN' | 'RESOLVED' | 'IGNORED';
  createdAt: string;
}

export interface AppNotification {
  id: string;
  type: 'INFO' | 'WARNING' | 'CRITICAL';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  linkTab?: string;
}

export interface AuditLogItem {
  id: string;
  user: string;
  action: string;
  record: string;
  oldValue?: string;
  newValue?: string;
  timestamp: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  type: DocumentType;
  uploadDate: string;
  linkedTransactionRef?: string;
  processingStatus: 'PROCESSED' | 'PENDING' | 'FAILED';
  aiConfidence: number;
  validationStatus: ValidationSeverity;
  fileSize: string;
  previewUrl?: string;
}
