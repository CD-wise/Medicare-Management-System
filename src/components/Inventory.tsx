import React from 'react';
import { 
  ClipboardList, 
  AlertCircle, 
  Plus, 
  History, 
  ArrowRightLeft,
  PackageCheck,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';

const STOCK_ITEMS = [
  { id: 'I-001', name: 'Hematology Reagent (Lyse)', category: 'Reagents', stock: 12, unit: 'Liters', threshold: 20, status: 'Low' },
  { id: 'I-002', name: 'Nitrile Gloves (Large)', category: 'Safety', stock: 450, unit: 'Units', threshold: 100, status: 'Healthy' },
  { id: 'I-003', name: 'Vacutainer Tubes (Gold)', category: 'Consumables', stock: 1200, unit: 'Units', threshold: 500, status: 'Healthy' },
];

export function Inventory() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-serif">Inventory Control</h1>
          <p className="text-slate-500">Monitor reagents, consumables, and laboratory equipment.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-sm">
             <History className="w-4 h-4" />
             Audit Log
           </button>
           <button className="flex items-center gap-2 bg-brand text-white px-6 py-2 rounded-xl font-medium hover:bg-brand-light transition-all shadow-lg shadow-brand/10 text-sm">
             <Plus className="w-4 h-4" />
             Add Stock Item
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <ClipboardList className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total SKUs</span>
            </div>
            <div className="text-3xl font-bold">142</div>
            <p className="text-xs text-slate-500 mt-1">Across 4 departments</p>
         </div>
         <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <AlertCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Low Stock</span>
            </div>
            <div className="text-3xl font-bold text-amber-900">8 Items</div>
            <p className="text-xs text-amber-800 mt-1 italic">Re-order alerts triggered</p>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                <PackageCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Usage Rate</span>
            </div>
            <div className="text-3xl font-bold">94%</div>
            <p className="text-xs text-slate-500 mt-1">Efficiency vs forecast</p>
         </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <h3 className="font-bold">Managed Stock</h3>
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             <input type="text" placeholder="Search inventory..." className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-xs outline-none focus:ring-1 focus:ring-accent" />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Item Name / ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Current Stock</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Threshold</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STOCK_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold">{item.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{item.id}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{item.category}</td>
                  <td className="px-6 py-4 text-sm font-medium">{item.stock} {item.unit}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{item.threshold} {item.unit}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      item.status === 'Low' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
                      <ArrowRightLeft className="w-4 h-4" />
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
