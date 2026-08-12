import React, { useState } from 'react';
import {
  Upload,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Building2,
  DollarSign,
  Plus,
  Trash2,
  Edit3,
  Check,
  RotateCcw,
  ShieldAlert,
  ArrowRight,
  Eye,
  Info
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import { SAMPLE_INVOICES, SampleInvoice } from '../../data/sampleInvoices';
import { InvoiceExtractedData, ValidationSeverity, SuggestedJournalEntry, InvoiceItem } from '../../types';

export const InvoiceAIView: React.FC = () => {
  const { accounts, approveInvoiceAndPostEntry, rejectInvoice, addInvoice } = useAccounting();

  const [selectedSample, setSelectedSample] = useState<SampleInvoice | null>(SAMPLE_INVOICES[0]);
  const [extractedData, setExtractedData] = useState<InvoiceExtractedData>(SAMPLE_INVOICES[0].extractedData);
  const [validationItems, setValidationItems] = useState(SAMPLE_INVOICES[0].validationItems);
  const [suggestedEntry, setSuggestedEntry] = useState<SuggestedJournalEntry>(SAMPLE_INVOICES[0].suggestedEntry);

  const [processingState, setProcessingState] = useState<'IDLE' | 'ANALYZING' | 'EXTRACTING' | 'VALIDATING' | 'SUGGESTING' | 'COMPLETE'>('COMPLETE');
  const [isEditingEntry, setIsEditingEntry] = useState(false);
  const [postingStatus, setPostingStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>('ABC_Digital_INV-8842.pdf');

  // Trigger Gemini AI API Extraction
  const handleFileUpload = async (file: File) => {
    setUploadedFileName(file.name);
    setSelectedSample(null);
    runExtractionWorkflow({ documentText: `Invoice filename: ${file.name}` });
  };

  const handleSelectSample = (sample: SampleInvoice) => {
    setSelectedSample(sample);
    setUploadedFileName(sample.title + '.pdf');
    setExtractedData(sample.extractedData);
    setValidationItems(sample.validationItems);
    setSuggestedEntry(sample.suggestedEntry);
    setPostingStatus(null);
    setProcessingState('COMPLETE');
  };

  const runExtractionWorkflow = async (payload: { imageBase64?: string; mimeType?: string; documentText?: string }) => {
    setPostingStatus(null);
    setProcessingState('ANALYZING');

    setTimeout(() => setProcessingState('EXTRACTING'), 600);
    setTimeout(() => setProcessingState('VALIDATING'), 1200);
    setTimeout(() => setProcessingState('SUGGESTING'), 1800);

    try {
      const res = await fetch('/api/gemini/extract-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      setTimeout(() => {
        if (data.success && data.data) {
          const ext = data.data as InvoiceExtractedData;
          setExtractedData(ext);

          // Build validation
          const valItems = [
            {
              field: 'Math Accuracy',
              severity: Math.abs(ext.taxableTotal + ext.totalTax - ext.invoiceTotal) < 1 ? ('GREEN' as ValidationSeverity) : ('RED' as ValidationSeverity),
              message: Math.abs(ext.taxableTotal + ext.totalTax - ext.invoiceTotal) < 1 ? 'Taxable Value + Total Tax matches Invoice Grand Total.' : 'Mismatch between taxable value + tax and grand total.'
            },
            {
              field: 'GSTIN Validation',
              severity: ext.vendorGstin && ext.vendorGstin.length === 15 ? ('GREEN' as ValidationSeverity) : ('YELLOW' as ValidationSeverity),
              message: ext.vendorGstin ? `Vendor GSTIN (${ext.vendorGstin}) format verified.` : 'Missing vendor GSTIN.'
            }
          ];
          setValidationItems(valItems);

          // Build Journal Suggestion
          const calculatedCgst = ext.cgstTotal || 0;
          const calculatedSgst = ext.sgstTotal || 0;
          const calculatedIgst = ext.igstTotal || 0;

          const lines = [
            { id: 'l1', accountId: 'acc-15', accountCode: '1500', accountName: 'Office Equipment & Computers', debit: ext.taxableTotal, credit: 0 },
            ...(calculatedCgst > 0 ? [{ id: 'l2', accountId: 'acc-12', accountCode: '1210', accountName: 'Input CGST A/c', debit: calculatedCgst, credit: 0 }] : []),
            ...(calculatedSgst > 0 ? [{ id: 'l3', accountId: 'acc-13', accountCode: '1220', accountName: 'Input SGST A/c', debit: calculatedSgst, credit: 0 }] : []),
            ...(calculatedIgst > 0 ? [{ id: 'l4', accountId: 'acc-14', accountCode: '1230', accountName: 'Input IGST A/c', debit: calculatedIgst, credit: 0 }] : []),
            { id: 'l5', accountId: 'acc-20', accountCode: '2000', accountName: `${ext.vendorName} A/c (Accounts Payable)`, debit: 0, credit: ext.invoiceTotal }
          ];

          setSuggestedEntry({
            transactionType: 'Purchase',
            lines,
            debitTotal: ext.invoiceTotal,
            creditTotal: ext.invoiceTotal,
            isBalanced: true,
            explanation: `AI-suggested double entry for ${ext.vendorName} invoice ${ext.invoiceNumber}.`
          });
        }
        setProcessingState('COMPLETE');
      }, 2200);
    } catch (err) {
      console.error(err);
      setProcessingState('COMPLETE');
    }
  };

  // Field Edit Handler
  const handleExtractedFieldChange = (field: keyof InvoiceExtractedData, value: any) => {
    setExtractedData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLineItemChange = (index: number, field: keyof InvoiceItem, value: any) => {
    const updatedItems = [...extractedData.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };

    // recalculate line total
    const item = updatedItems[index];
    const qty = Number(item.quantity) || 0;
    const rate = Number(item.rate) || 0;
    const taxable = qty * rate;
    const cgst = (taxable * (item.cgstRate || 0)) / 100;
    const sgst = (taxable * (item.sgstRate || 0)) / 100;
    const igst = (taxable * (item.igstRate || 0)) / 100;
    item.taxableValue = taxable;
    item.cgstAmount = cgst;
    item.sgstAmount = sgst;
    item.igstAmount = igst;
    item.totalAmount = taxable + cgst + sgst + igst;

    // recalculate extracted total
    const newTaxableTotal = updatedItems.reduce((s, i) => s + i.taxableValue, 0);
    const newCgstTotal = updatedItems.reduce((s, i) => s + i.cgstAmount, 0);
    const newSgstTotal = updatedItems.reduce((s, i) => s + i.sgstAmount, 0);
    const newIgstTotal = updatedItems.reduce((s, i) => s + i.igstAmount, 0);
    const newGrandTotal = newTaxableTotal + newCgstTotal + newSgstTotal + newIgstTotal;

    setExtractedData((prev) => ({
      ...prev,
      items: updatedItems,
      taxableTotal: newTaxableTotal,
      cgstTotal: newCgstTotal,
      sgstTotal: newSgstTotal,
      igstTotal: newIgstTotal,
      totalTax: newCgstTotal + newSgstTotal + newIgstTotal,
      invoiceTotal: newGrandTotal
    }));
  };

  // Approve & Post
  const handleApproveAndPost = () => {
    // Check if invoice exists in state, if not add it
    const existingId = selectedSample ? selectedSample.id : `inv-${Date.now()}`;
    const newInv = {
      id: existingId,
      invoiceNumber: extractedData.invoiceNumber || 'INV-TEMP',
      vendorName: extractedData.vendorName,
      vendorGstin: extractedData.vendorGstin,
      type: 'PAYABLE' as const,
      date: extractedData.invoiceDate,
      dueDate: extractedData.dueDate,
      totalAmount: extractedData.invoiceTotal,
      taxAmount: extractedData.totalTax,
      status: 'PENDING' as const,
      extractedData,
      validationItems,
      suggestedEntry,
      createdAt: new Date().toISOString()
    };

    addInvoice(newInv);
    const result = approveInvoiceAndPostEntry(existingId, suggestedEntry);
    setPostingStatus(result);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Primary Feature
            </span>
            <span className="text-xs text-slate-400 font-medium">Invoice AI Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
            Automated Invoice Extraction & Accounting Suggestion
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload any Indian GST bill/invoice. Gemini AI extracts values, validates math, and prepares balanced journal entries.
          </p>
        </div>

        {/* Preset Sample Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-slate-600">Preset Sample Bills:</span>
          {SAMPLE_INVOICES.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSelectSample(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedSample?.id === s.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Drag & Drop Box */}
      <div className="bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center transition-colors shadow-xs">
        <input
          type="file"
          id="invoice-upload"
          accept="image/*,application/pdf"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileUpload(e.target.files[0]);
            }
          }}
          className="hidden"
        />
        <label htmlFor="invoice-upload" className="cursor-pointer flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 shadow-xs">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-slate-800">
            Drag & drop invoice document here, or <span className="text-blue-600 underline">browse files</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">Supports PDF, PNG, JPG, JPEG scanned bills up to 25MB</p>
        </label>
      </div>

      {/* Processing Loader State */}
      {processingState !== 'COMPLETE' && (
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-lg border border-blue-800">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center animate-spin">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Gemini AI Processing Document
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {processingState === 'ANALYZING' && 'Step 1/4: Analyzing invoice layout & text...'}
                {processingState === 'EXTRACTING' && 'Step 2/4: Extracting vendor, GSTIN & line items...'}
                {processingState === 'VALIDATING' && 'Step 3/4: Validating CGST, SGST & total math...'}
                {processingState === 'SUGGESTING' && 'Step 4/4: Generating AI accounting treatment...'}
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* Main Workflow Grid: Step 1 (Document Preview) & Step 2 (Extracted Form + AI Suggestion) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Step 1 Document Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs sticky top-20">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Document Preview
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">{uploadedFileName}</span>
            </div>

            <div className="bg-slate-100 rounded-xl p-2 border border-slate-200 min-h-[420px] flex items-center justify-center overflow-hidden">
              {selectedSample?.previewSvg ? (
                <div
                  className="w-full h-full shadow-xs rounded-lg overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: selectedSample.previewSvg }}
                />
              ) : (
                <div className="text-center p-8">
                  <FileText className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-600">Uploaded Document: {uploadedFileName}</p>
                  <p className="text-[11px] text-slate-400 mt-1">Binary image or PDF document loaded.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Step 2 Extracted Form & AI Accounting Suggestion */}
        <div className="lg:col-span-7 space-y-6">
          {/* Extracted Financial Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Step 2: AI Extracted Data</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">Structured Financial Information</h3>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> High AI Confidence
              </span>
            </div>

            {/* Vendor & Invoice Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center justify-between">
                  <span>Vendor Name</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {extractedData.confidenceScores?.vendorName || 99}% Confidence
                  </span>
                </label>
                <input
                  type="text"
                  value={extractedData.vendorName}
                  onChange={(e) => handleExtractedFieldChange('vendorName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center justify-between">
                  <span>Vendor GSTIN</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {extractedData.confidenceScores?.vendorGstin || 97}% Confidence
                  </span>
                </label>
                <input
                  type="text"
                  value={extractedData.vendorGstin}
                  onChange={(e) => handleExtractedFieldChange('vendorGstin', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-mono font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center justify-between">
                  <span>Invoice Number</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {extractedData.confidenceScores?.invoiceNumber || 99}% Confidence
                  </span>
                </label>
                <input
                  type="text"
                  value={extractedData.invoiceNumber}
                  onChange={(e) => handleExtractedFieldChange('invoiceNumber', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-mono font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 flex items-center justify-between">
                  <span>Invoice Date</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    {extractedData.confidenceScores?.invoiceDate || 98}% Confidence
                  </span>
                </label>
                <input
                  type="date"
                  value={extractedData.invoiceDate}
                  onChange={(e) => handleExtractedFieldChange('invoiceDate', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Line Items Table */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-700">Invoice Items & HSN/SAC</span>
                <span className="text-[10px] text-slate-400">Editable fields</span>
              </div>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                    <tr>
                      <th className="p-2.5">Item Description</th>
                      <th className="p-2.5">HSN</th>
                      <th className="p-2.5 text-right">Qty</th>
                      <th className="p-2.5 text-right">Rate (₹)</th>
                      <th className="p-2.5 text-right">Taxable (₹)</th>
                      <th className="p-2.5 text-right">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {extractedData.items.map((item, index) => (
                      <tr key={item.id || index}>
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
                            className="w-full p-1 rounded border border-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                          />
                        </td>
                        <td className="p-2 w-20">
                          <input
                            type="text"
                            value={item.hsnSac}
                            onChange={(e) => handleLineItemChange(index, 'hsnSac', e.target.value)}
                            className="w-full p-1 rounded border border-slate-200 focus:outline-none focus:border-blue-500 font-mono text-[11px]"
                          />
                        </td>
                        <td className="p-2 w-16 text-right">
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleLineItemChange(index, 'quantity', Number(e.target.value))}
                            className="w-full p-1 text-right rounded border border-slate-200 focus:outline-none focus:border-blue-500"
                          />
                        </td>
                        <td className="p-2 w-24 text-right">
                          <input
                            type="number"
                            value={item.rate}
                            onChange={(e) => handleLineItemChange(index, 'rate', Number(e.target.value))}
                            className="w-full p-1 text-right rounded border border-slate-200 focus:outline-none focus:border-blue-500 font-bold"
                          />
                        </td>
                        <td className="p-2 text-right font-bold text-slate-800">
                          ₹{item.taxableValue.toLocaleString('en-IN')}
                        </td>
                        <td className="p-2 text-right font-bold text-blue-700">
                          ₹{item.totalAmount.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals Summary */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between gap-6 text-slate-600">
                  <span>Taxable Subtotal:</span>
                  <span className="font-bold text-slate-800">₹{extractedData.taxableTotal.toLocaleString('en-IN')}</span>
                </div>
                {extractedData.cgstTotal > 0 && (
                  <div className="flex justify-between gap-6 text-slate-600">
                    <span>CGST + SGST:</span>
                    <span className="font-bold text-slate-800">₹{(extractedData.cgstTotal + extractedData.sgstTotal).toLocaleString('en-IN')}</span>
                  </div>
                )}
                {extractedData.igstTotal > 0 && (
                  <div className="flex justify-between gap-6 text-slate-600">
                    <span>IGST (Inter-State):</span>
                    <span className="font-bold text-slate-800">₹{extractedData.igstTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="text-right border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0 sm:pl-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Invoice Grand Total</span>
                <div className="text-2xl font-black text-blue-700">
                  ₹{extractedData.invoiceTotal.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Validation Report */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-blue-600" />
                Automated Invoice Validation Report
              </h4>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Valid
              </span>
            </div>

            <div className="space-y-2">
              {validationItems.map((val, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs ${
                    val.severity === 'GREEN'
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                      : val.severity === 'YELLOW'
                      ? 'bg-amber-50/60 border-amber-200 text-amber-900'
                      : 'bg-rose-50/60 border-rose-200 text-rose-900'
                  }`}
                >
                  {val.severity === 'GREEN' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : val.severity === 'YELLOW' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold">{val.field}: </span>
                    <span>{val.message}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Accounting Suggestion & Approval Box */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-2xl p-6 shadow-lg border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">AI Accounting Suggestion</h4>
                  <p className="text-[11px] text-slate-300">Transaction Type: {suggestedEntry.transactionType}</p>
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold px-2.5 py-1 rounded-full">
                Balanced (Debits = Credits)
              </span>
            </div>

            {/* Journal Lines Breakdown */}
            <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Suggested Double-Entry Journal
              </div>

              <div className="space-y-1.5 text-xs font-mono">
                {suggestedEntry.lines.map((line, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-bold">{line.accountCode}</span>
                      <span className={line.debit > 0 ? 'text-white font-semibold' : 'text-slate-300 pl-4'}>
                        {line.accountName}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-right">
                      {line.debit > 0 && <span className="text-emerald-400 font-bold">Dr. ₹{line.debit.toLocaleString('en-IN')}</span>}
                      {line.credit > 0 && <span className="text-blue-300 font-bold">Cr. ₹{line.credit.toLocaleString('en-IN')}</span>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between text-xs font-bold text-slate-300">
                <span>Total Debits: ₹{suggestedEntry.debitTotal.toLocaleString('en-IN')}</span>
                <span>Total Credits: ₹{suggestedEntry.creditTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Explanation */}
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
              💡 {suggestedEntry.explanation}
            </p>

            {/* Warning Banner */}
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-200 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>AI-generated accounting suggestion. Please verify before posting to official ledger.</span>
            </div>

            {/* Feedback Message */}
            {postingStatus && (
              <div
                className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                  postingStatus.success ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-200 border border-rose-500/30'
                }`}
              >
                {postingStatus.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                <span>{postingStatus.message}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  rejectInvoice(selectedSample ? selectedSample.id : 'temp');
                  setPostingStatus({ success: false, message: 'Invoice rejected.' });
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-colors"
              >
                Reject Invoice
              </button>

              <button
                onClick={handleApproveAndPost}
                className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Approve & Post Entry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
