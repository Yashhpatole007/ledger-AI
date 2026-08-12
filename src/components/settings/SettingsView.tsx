import React, { useState } from 'react';
import { Settings as SettingsIcon, Building2, Shield, Sparkles, Users, Save, Check } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';

export const SettingsView: React.FC = () => {
  const { company, setCompany, users, user } = useAccounting();

  const [companyName, setCompanyName] = useState(company.name);
  const [gstin, setGstin] = useState(company.gstin);
  const [pan, setPan] = useState(company.pan);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    setCompany((prev) => ({
      ...prev,
      name: companyName,
      gstin,
      pan
    }));
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-blue-600" />
            Company & AI Engine Settings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure company registration details, GST parameters, and AI governance policies.
          </p>
        </div>
      </div>

      {/* Company Profile Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Building2 className="w-4 h-4 text-blue-600" />
          Company Business Registration
        </h2>

        <form onSubmit={handleSaveCompany} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-600 mb-1">Company Legal Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-600 mb-1">GSTIN Registration Number</label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-600 mb-1">PAN Number</label>
              <input
                type="text"
                value={pan}
                onChange={(e) => setPan(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-600 mb-1">Base Currency</label>
              <input
                type="text"
                disabled
                value="INR (Indian Rupee - ₹)"
                className="w-full p-2.5 border border-slate-200 bg-slate-50 rounded-xl font-bold text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            {savedMessage ? (
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Check className="w-4 h-4" /> Company profile updated!
              </span>
            ) : <span />}

            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Company Profile</span>
            </button>
          </div>
        </form>
      </div>

      {/* AI Governance Policy */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-600" />
          AI Accounting Governance & Hard Rules
        </h2>

        <div className="space-y-3 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-800 block">Mandatory Human Approval Constraint</span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                AI can suggest journal entries but can NEVER automatically post to general ledger without human authorization.
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 font-black px-3 py-1 rounded-full text-[10px]">
              ENFORCED ON
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-800 block">Strict Debit/Credit Balancing Rule</span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Rejects any journal entry where total debits do not strictly equal total credits.
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 font-black px-3 py-1 rounded-full text-[10px]">
              ENFORCED ON
            </span>
          </div>
        </div>
      </div>

      {/* Team Users */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Users className="w-4 h-4 text-blue-600" />
          Finance Team & Access Control
        </h2>

        <div className="divide-y divide-slate-100 text-xs">
          {users.map((u) => (
            <div key={u.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center">
                  {u.avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="text-[11px] text-slate-400">{u.email}</div>
                </div>
              </div>
              <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-1 rounded-full text-[10px]">
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
