import React from 'react';
import { FolderArchive, FileText, Upload, Download, Eye, Search } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

export const DocumentsView: React.FC = () => {
  const { invoices, setActiveTab } = useAccounting();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <FolderArchive className="w-5 h-5 text-blue-600" />
            Document Archive & Digital Vault
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Encrypted cloud document repository storing original invoice PDFs, bills, and tax receipts.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('invoices')}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2 shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {invoices.map((inv) => (
          <div key={inv.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="truncate">
                <h3 className="text-xs font-bold text-slate-900 truncate">{inv.invoiceNumber}.pdf</h3>
                <p className="text-[10px] text-slate-400 font-medium">{inv.vendorName || inv.customerName}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">₹{inv.totalAmount.toLocaleString('en-IN')}</span>
              <span className="text-[10px] font-bold text-slate-400 font-mono">{inv.date}</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setActiveTab('invoices')}
                className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>Inspect AI Extract</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
