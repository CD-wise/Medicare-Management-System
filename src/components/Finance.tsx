import React from 'react';
import { CreditCard, DollarSign, Download, ArrowUpRight, ArrowDownLeft, FileCheck, Search } from 'lucide-react';
import { motion } from 'motion/react';

const TRANSACTIONS = [
  { id: 'TX-101', patient: 'Sarah Jenkins', amount: 110.00, method: 'Card', status: 'Paid', date: '2026-05-02' },
  { id: 'TX-102', patient: 'James Wilson', amount: 65.00, method: 'Insurance', status: 'Pending', date: '2026-05-02' },
  { id: 'TX-103', patient: 'Anita Bvumbe', amount: 15.00, method: 'Cash', status: 'Paid', date: '2026-05-01' },
];

export function Finance() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Revenue & Billing</h1>
          <p className="text-slate-500">Track invoices, payments, and financial reconciliation.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-sm">
             <Download className="w-4 h-4" />
             Export Report
           </button>
           <button className="flex items-center gap-2 bg-brand text-white px-6 py-2 rounded-xl font-medium hover:bg-brand-light transition-all shadow-lg shadow-brand/10 text-sm">
             <DollarSign className="w-4 h-4" />
             Reconcile Daily
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="text-sm font-medium text-slate-500 mb-2">Daily Revenue</div>
            <div className="text-3xl font-bold">$4,280.50</div>
            <div className="mt-2 flex items-center gap-1 text-green-600 text-xs font-bold">
               <ArrowUpRight className="w-3 h-3" />
               12% from yesterday
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="text-sm font-medium text-slate-500 mb-2">Outstanding Invoices</div>
            <div className="text-3xl font-bold">$840.00</div>
            <div className="mt-2 flex items-center gap-1 text-amber-600 text-xs font-bold">
               <ArrowDownLeft className="w-3 h-3" />
               4 pending insurance claims
            </div>
         </div>
         <div className="bg-brand text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
            <div className="text-sm font-medium text-slate-300 mb-2">Net Margin (MoM)</div>
            <div className="text-3xl font-bold">64.2%</div>
            <div className="mt-2 text-slate-400 text-xs">Optimized target range achieved.</div>
         </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
         <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold">Recent Billing</h3>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <input type="text" placeholder="Search by ID or Patient" className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-xs outline-none focus:ring-1 focus:ring-accent" />
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="bg-slate-50/50">
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Invoice #</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Patient</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Method</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Amount</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Status</th>
                     <th className="px-6 py-4 text-right px-6 py-4"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {TRANSACTIONS.map(tx => (
                    <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-6 py-4 font-mono text-xs">{tx.id}</td>
                       <td className="px-6 py-4">
                          <div className="text-sm font-bold">{tx.patient}</div>
                          <div className="text-[10px] text-slate-400">{tx.date}</div>
                       </td>
                       <td className="px-6 py-4 text-sm text-slate-600">{tx.method}</td>
                       <td className="px-6 py-4 text-sm font-bold">${tx.amount.toFixed(2)}</td>
                       <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${tx.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                             {tx.status}
                          </span>
                       </td>
                       <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                             <FileCheck className="w-4 h-4" />
                          </button>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
