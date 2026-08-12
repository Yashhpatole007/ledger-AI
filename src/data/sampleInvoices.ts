import { InvoiceExtractedData, ValidationSeverity, InvoiceValidationItem, SuggestedJournalEntry } from '../types';

export interface SampleInvoice {
  id: string;
  title: string;
  vendorName: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  fileType: string;
  previewSvg: string;
  extractedData: InvoiceExtractedData;
  validationItems: InvoiceValidationItem[];
  suggestedEntry: SuggestedJournalEntry;
}

export const SAMPLE_INVOICES: SampleInvoice[] = [
  {
    id: 'sample-1',
    title: 'Hardware & Office Equipment',
    vendorName: 'ABC Digital Equipment Ltd',
    invoiceNumber: 'INV-2025-8842',
    date: '2026-07-14',
    amount: 59000,
    fileType: 'PDF Document',
    previewSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%" style="background:#ffffff; font-family: sans-serif; font-size:12px; color:#1e293b;">
      <rect x="0" y="0" width="600" height="800" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Header -->
      <rect x="30" y="30" width="540" height="90" rx="8" fill="#1e293b"/>
      <text x="50" y="65" fill="#ffffff" font-size="22" font-weight="bold">ABC DIGITAL EQUIPMENT LTD</text>
      <text x="50" y="85" fill="#94a3b8" font-size="11">GSTIN: 27AABCA1234F1Z9 | Reg Office: Andheri East, Mumbai - 400069</text>
      <text x="50" y="102" fill="#94a3b8" font-size="11">Email: billing@abcdigital.in | Phone: +91 22 4910 8800</text>
      <text x="450" y="65" fill="#38bdf8" font-size="20" font-weight="bold" text-anchor="end">TAX INVOICE</text>

      <!-- Invoice Details Grid -->
      <rect x="30" y="135" width="540" height="85" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="45" y="160" font-weight="bold" fill="#334155">Billed To:</text>
      <text x="45" y="180" font-weight="bold">Apex Technologies Pvt Ltd</text>
      <text x="45" y="195" fill="#64748b">GSTIN: 27AAAAA0000A1Z5</text>
      <text x="45" y="210" fill="#64748b">BKC Commercial Tower, Bandra, Mumbai - 400051</text>

      <text x="360" y="160" font-weight="bold" fill="#334155">Invoice No:</text>
      <text x="450" y="160" font-weight="bold">INV-2025-8842</text>
      <text x="360" y="180" fill="#64748b">Invoice Date:</text>
      <text x="450" y="180">14-Jul-2026</text>
      <text x="360" y="198" fill="#64748b">Due Date:</text>
      <text x="450" y="198">28-Jul-2026</text>
      <text x="360" y="214" fill="#64748b">Place of Supply:</text>
      <text x="450" y="214">Maharashtra (27)</text>

      <!-- Table Header -->
      <rect x="30" y="240" width="540" height="30" fill="#e2e8f0"/>
      <text x="40" y="260" font-weight="bold" fill="#334155">Item Description</text>
      <text x="240" y="260" font-weight="bold" fill="#334155">HSN</text>
      <text x="300" y="260" font-weight="bold" fill="#334155">Qty</text>
      <text x="350" y="260" font-weight="bold" fill="#334155">Rate (₹)</text>
      <text x="440" y="260" font-weight="bold" fill="#334155">Taxable (₹)</text>
      <text x="520" y="260" font-weight="bold" fill="#334155">GST %</text>

      <!-- Items -->
      <text x="40" y="290">Dell UltraSharp 27" 4K Monitor</text>
      <text x="240" y="290">8471</text>
      <text x="300" y="290">2 Nos</text>
      <text x="350" y="290">25,000.00</text>
      <text x="440" y="290">50,000.00</text>
      <text x="520" y="290">18%</text>

      <line x1="30" y1="315" x2="570" y2="315" stroke="#e2e8f0"/>

      <!-- Totals -->
      <rect x="320" y="330" width="250" height="170" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="335" y="355" fill="#64748b">Sub Total (Taxable):</text>
      <text x="550" y="355" text-anchor="end" font-weight="bold">₹ 50,000.00</text>

      <text x="335" y="380" fill="#64748b">CGST @ 9%:</text>
      <text x="550" y="380" text-anchor="end">₹ 4,500.00</text>

      <text x="335" y="405" fill="#64748b">SGST @ 9%:</text>
      <text x="550" y="405" text-anchor="end">₹ 4,500.00</text>

      <line x1="335" y1="420" x2="550" y2="420" stroke="#cbd5e1"/>

      <text x="335" y="445" font-size="14" font-weight="bold" fill="#1e293b">Total Amount Payable:</text>
      <text x="550" y="445" font-size="16" text-anchor="end" font-weight="bold" fill="#2563eb">₹ 59,000.00</text>

      <!-- Payment Info -->
      <rect x="30" y="330" width="270" height="170" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="45" y="355" font-weight="bold" fill="#334155">Bank Payment Info:</text>
      <text x="45" y="380" fill="#475569">Bank: HDFC Bank Ltd</text>
      <text x="45" y="398" fill="#475569">A/C No: 50200049102834</text>
      <text x="45" y="416" fill="#475569">IFSC: HDFC0000128</text>
      <text x="45" y="434" fill="#475569">Branch: Andheri East Branch</text>
      <text x="45" y="465" font-size="10" fill="#64748b">This is a computer-generated invoice.</text>
    </svg>`,
    extractedData: {
      vendorName: 'ABC Digital Equipment Ltd',
      vendorAddress: 'Andheri East, Mumbai - 400069',
      vendorGstin: '27AABCA1234F1Z9',
      invoiceNumber: 'INV-2025-8842',
      invoiceDate: '2026-07-14',
      dueDate: '2026-07-28',
      poNumber: 'PO-99120',
      placeOfSupply: 'Maharashtra (27)',
      items: [
        {
          id: 'item-1',
          description: 'Dell UltraSharp 27" 4K Monitor',
          hsnSac: '8471',
          quantity: 2,
          unit: 'Nos',
          rate: 25000,
          discount: 0,
          taxableValue: 50000,
          cgstRate: 9,
          cgstAmount: 450000 / 100, // 4500
          sgstRate: 9,
          sgstAmount: 4500,
          igstRate: 0,
          igstAmount: 0,
          totalAmount: 59000
        }
      ],
      taxableTotal: 50000,
      cgstTotal: 4500,
      sgstTotal: 4500,
      igstTotal: 0,
      cessTotal: 0,
      totalTax: 9000,
      invoiceTotal: 59000,
      paymentTerms: 'Net 14 days',
      bankDetails: 'HDFC Bank - A/C 50200049102834 (IFSC HDFC0000128)',
      confidenceScores: {
        vendorName: 99,
        invoiceNumber: 99,
        invoiceDate: 98,
        totalAmount: 99,
        vendorGstin: 97,
        lineItems: 96
      }
    },
    validationItems: [
      {
        field: 'Tax Calculation',
        severity: 'GREEN' as ValidationSeverity,
        message: 'Calculated CGST (₹4,500) + SGST (₹4,500) equals total tax (₹9,000).'
      },
      {
        field: 'Math Verification',
        severity: 'GREEN' as ValidationSeverity,
        message: 'Taxable value (₹50,000) + Total Tax (₹9,000) matches grand total (₹59,000).'
      },
      {
        field: 'GSTIN Format',
        severity: 'GREEN' as ValidationSeverity,
        message: 'GSTIN format 27AABCA1234F1Z9 is valid Maharashtra state code.'
      },
      {
        field: 'Duplicate Check',
        severity: 'GREEN' as ValidationSeverity,
        message: 'No duplicate invoice number found in database.'
      }
    ],
    suggestedEntry: {
      transactionType: 'Purchase',
      lines: [
        {
          id: 'line-1',
          accountId: 'acc-15',
          accountCode: '1500',
          accountName: 'Office Equipment',
          debit: 50000,
          credit: 0
        },
        {
          id: 'line-2',
          accountId: 'acc-12',
          accountCode: '1210',
          accountName: 'Input CGST A/c',
          debit: 4500,
          credit: 0
        },
        {
          id: 'line-3',
          accountId: 'acc-13',
          accountCode: '1220',
          accountName: 'Input SGST A/c',
          debit: 4500,
          credit: 0
        },
        {
          id: 'line-4',
          accountId: 'acc-21',
          accountCode: '2100',
          accountName: 'ABC Digital Equipment Ltd A/c',
          debit: 0,
          credit: 59000
        }
      ],
      debitTotal: 59000,
      creditTotal: 59000,
      isBalanced: true,
      explanation: 'Capital expenditure for 2 Dell 4K Monitors categorized under Office Equipment asset with eligible 18% Input Tax Credit (9% CGST + 9% SGST).'
    }
  },
  {
    id: 'sample-2',
    title: 'Cloud Infrastructure Subscription',
    vendorName: 'CloudScale Systems India Pvt Ltd',
    invoiceNumber: 'CS-IN-90812',
    date: '2026-08-01',
    amount: 118000,
    fileType: 'PDF Document',
    previewSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%" style="background:#ffffff; font-family: sans-serif; font-size:12px; color:#1e293b;">
      <rect x="0" y="0" width="600" height="800" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="30" y="30" width="540" height="90" rx="8" fill="#0f172a"/>
      <text x="50" y="65" fill="#ffffff" font-size="22" font-weight="bold">CLOUDSCALE SYSTEMS INDIA</text>
      <text x="50" y="85" fill="#94a3b8" font-size="11">GSTIN: 29AAACC8890K1ZP | Cyber City, Bengaluru, Karnataka</text>
      <text x="450" y="65" fill="#3b82f6" font-size="20" font-weight="bold" text-anchor="end">INVOICE</text>

      <rect x="30" y="135" width="540" height="85" rx="6" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="45" y="160" font-weight="bold" fill="#334155">Billed To:</text>
      <text x="45" y="180" font-weight="bold">Apex Technologies Pvt Ltd</text>
      <text x="45" y="195" fill="#64748b">GSTIN: 27AAAAA0000A1Z5 (Maharashtra)</text>

      <text x="360" y="160" font-weight="bold" fill="#334155">Invoice No:</text>
      <text x="450" y="160" font-weight="bold">CS-IN-90812</text>
      <text x="360" y="180" fill="#64748b">Date:</text>
      <text x="450" y="180">01-Aug-2026</text>
      <text x="360" y="198" fill="#64748b">Inter-State Supply:</text>
      <text x="450" y="198">IGST Applicable (18%)</text>

      <rect x="30" y="240" width="540" height="30" fill="#e2e8f0"/>
      <text x="40" y="260" font-weight="bold" fill="#334155">Service Description</text>
      <text x="240" y="260" font-weight="bold" fill="#334155">SAC</text>
      <text x="300" y="260" font-weight="bold" fill="#334155">Qty</text>
      <text x="350" y="260" font-weight="bold" fill="#334155">Rate (₹)</text>
      <text x="440" y="260" font-weight="bold" fill="#334155">Taxable (₹)</text>
      <text x="520" y="260" font-weight="bold" fill="#334155">IGST %</text>

      <text x="40" y="290">Enterprise Cloud Compute & AI Hosting (Monthly)</text>
      <text x="240" y="290">998315</text>
      <text x="300" y="290">1 Month</text>
      <text x="350" y="290">1,00,000.00</text>
      <text x="440" y="290">1,00,000.00</text>
      <text x="520" y="290">18%</text>

      <rect x="320" y="330" width="250" height="150" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="335" y="355" fill="#64748b">Taxable Value:</text>
      <text x="550" y="355" text-anchor="end" font-weight="bold">₹ 1,00,000.00</text>
      <text x="335" y="380" fill="#64748b">Integrated Tax (IGST 18%):</text>
      <text x="550" y="380" text-anchor="end">₹ 18,000.00</text>
      <line x1="335" y1="400" x2="550" y2="400" stroke="#cbd5e1"/>
      <text x="335" y="425" font-size="14" font-weight="bold" fill="#1e293b">Total Amount Payable:</text>
      <text x="550" y="425" font-size="16" text-anchor="end" font-weight="bold" fill="#2563eb">₹ 1,18,000.00</text>
    </svg>`,
    extractedData: {
      vendorName: 'CloudScale Systems India Pvt Ltd',
      vendorAddress: 'Cyber City, Bengaluru, Karnataka - 560103',
      vendorGstin: '29AAACC8890K1ZP',
      invoiceNumber: 'CS-IN-90812',
      invoiceDate: '2026-08-01',
      dueDate: '2026-08-15',
      poNumber: 'PO-8812',
      placeOfSupply: 'Maharashtra (27)',
      items: [
        {
          id: 'item-1',
          description: 'Enterprise Cloud Compute & AI Hosting (Monthly)',
          hsnSac: '998315',
          quantity: 1,
          unit: 'Month',
          rate: 100000,
          discount: 0,
          taxableValue: 100000,
          cgstRate: 0,
          cgstAmount: 0,
          sgstRate: 0,
          sgstAmount: 0,
          igstRate: 18,
          igstAmount: 18000,
          totalAmount: 118000
        }
      ],
      taxableTotal: 100000,
      cgstTotal: 0,
      sgstTotal: 0,
      igstTotal: 18000,
      cessTotal: 0,
      totalTax: 18000,
      invoiceTotal: 118000,
      paymentTerms: 'Due on Receipt',
      bankDetails: 'ICICI Bank Ltd - A/C 000405001928 (IFSC ICIC0000004)',
      confidenceScores: {
        vendorName: 99,
        invoiceNumber: 99,
        invoiceDate: 99,
        totalAmount: 99,
        vendorGstin: 98,
        lineItems: 98
      }
    },
    validationItems: [
      {
        field: 'Tax Identification',
        severity: 'GREEN' as ValidationSeverity,
        message: 'Inter-state transaction (Karnataka to Maharashtra). IGST @ 18% correctly applied.'
      },
      {
        field: 'Math Verification',
        severity: 'GREEN' as ValidationSeverity,
        message: 'Taxable Value (₹1,00,000) + IGST (₹18,000) = ₹1,18,000.'
      },
      {
        field: 'Threshold Warning',
        severity: 'YELLOW' as ValidationSeverity,
        message: 'Invoice total exceeds ₹1,00,000. Recommended manager sign-off.'
      }
    ],
    suggestedEntry: {
      transactionType: 'Purchase',
      lines: [
        {
          id: 'line-1',
          accountId: 'acc-51',
          accountCode: '5100',
          accountName: 'Software & Hosting Expenses',
          debit: 100000,
          credit: 0
        },
        {
          id: 'line-2',
          accountId: 'acc-14',
          accountCode: '1230',
          accountName: 'Input IGST A/c',
          debit: 18000,
          credit: 0
        },
        {
          id: 'line-3',
          accountId: 'acc-22',
          accountCode: '2110',
          accountName: 'CloudScale Systems India Pvt Ltd A/c',
          debit: 0,
          credit: 118000
        }
      ],
      debitTotal: 118000,
      creditTotal: 118000,
      isBalanced: true,
      explanation: 'Operating SaaS & Hosting expense debit with 18% Input IGST credit.'
    }
  }
];
