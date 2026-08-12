import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  User,
  Table as TableIcon,
  Calculator,
  ArrowRight,
  HelpCircle,
  FileText,
  Receipt
} from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

interface ChatMessage {
  id: string;
  sender: 'USER' | 'AI';
  text: string;
  supportingTable?: { headers: string[]; rows: string[][] };
  calculationsText?: string;
  actionLinks?: string[];
  timestamp: string;
}

export const AIAssistantView: React.FC = () => {
  const { invoices, journalEntries, accounts, customers, vendors, setActiveTab } = useAccounting();

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'AI',
      text: "Hello! I am **Ask LedgerAI**, your AI Chartered Accounting assistant. I can query your actual general ledger, customer balances, vendor invoices, and financial reports in plain English or Hindi. What would you like to know?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const presetQueries = [
    'What were my total purchases last month?',
    'Who owes me the most money?',
    'Show invoices above ₹1 lakh.',
    'Which customers have overdue payments?',
    'Which vendor had the highest purchases?',
    'Why did expenses increase this month?'
  ];

  const handleSend = async (queryText: string) => {
    if (!queryText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'USER',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    // Prepare ledger context summary
    const contextSummary = {
      totalRevenue: accounts.filter((a) => a.type === 'REVENUE').reduce((s, a) => s + a.balance, 0),
      totalExpenses: accounts.filter((a) => a.type === 'EXPENSES').reduce((s, a) => s + a.balance, 0),
      accounts,
      customers: customers.map((c) => ({ name: c.name, currentBalance: c.currentBalance, overdueBalance: c.overdueBalance })),
      vendors: vendors.map((v) => ({ name: v.name, currentBalance: v.currentBalance })),
      invoices: invoices.map((i) => ({ number: i.invoiceNumber, party: i.vendorName || i.customerName, amount: i.totalAmount, date: i.date, status: i.status })),
      recentJournals: journalEntries.slice(0, 10).map((j) => ({ ref: j.journalId, desc: j.description, amount: j.debitTotal, status: j.status }))
    };

    try {
      const res = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: queryText, contextSummary })
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'AI',
        text: data.answerText || "I've reviewed your ledger records.",
        supportingTable: data.supportingTable,
        calculationsText: data.calculationsText,
        actionLinks: data.actionLinks,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">Ask LedgerAI</h1>
              <span className="text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full">
                Grounded in Real Ledger Data
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Instant answers grounded in your company's actual accounting database.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Queries Pills */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
          Suggested Financial Questions
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {presetQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-xl text-xs font-semibold transition-all shrink-0 shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4 min-h-[420px]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-3 ${m.sender === 'USER' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                m.sender === 'USER' ? 'bg-slate-800 text-white' : 'bg-blue-600 text-white shadow-xs'
              }`}
            >
              {m.sender === 'USER' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`space-y-3 max-w-[85%] ${m.sender === 'USER' ? 'text-right' : ''}`}>
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'USER'
                    ? 'bg-blue-600 text-white font-semibold rounded-tr-none'
                    : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-none shadow-2xs'
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>

                {/* Supporting Table if present */}
                {m.supportingTable && m.supportingTable.rows && m.supportingTable.rows.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-200 overflow-x-auto">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <TableIcon className="w-3 h-3 text-blue-600" /> Supporting Breakdown Table
                    </div>
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-slate-200/60 font-bold text-slate-700">
                        <tr>
                          {m.supportingTable.headers.map((h, i) => (
                            <th key={i} className="p-1.5">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {m.supportingTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-1.5 font-medium">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Calculations step if present */}
                {m.calculationsText && (
                  <div className="mt-3 p-2.5 bg-blue-100/60 rounded-xl border border-blue-200 text-blue-900 font-mono text-[11px] flex items-start gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Calculations: </span>
                      <span>{m.calculationsText}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action links */}
              {m.sender === 'AI' && (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    View Ledger Transactions <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setActiveTab('invoices')}
                    className="text-[11px] font-bold text-slate-600 hover:underline flex items-center gap-1"
                  >
                    View Invoices <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}

              <span className="text-[10px] text-slate-400 block px-1">{m.timestamp}</span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-xs font-semibold text-slate-600">
            <Sparkles className="w-4 h-4 text-blue-600 animate-spin" />
            <span>Analyzing ledger transactions & accounts database...</span>
          </div>
        )}
      </div>

      {/* Query Input Box */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-md flex items-center gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(inputQuery)}
          placeholder="Ask any question about your accounting records (e.g. 'Show total revenue in May')..."
          className="flex-1 px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none"
        />
        <button
          onClick={() => handleSend(inputQuery)}
          disabled={!inputQuery.trim() || loading}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-xs"
        >
          <span>Ask AI</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
