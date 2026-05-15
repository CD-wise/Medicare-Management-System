import React from 'react';
import { 
  UserCheck, 
  Users, 
  Clock, 
  CreditCard, 
  Briefcase, 
  FileText,
  CalendarDays,
  MoreVertical
} from 'lucide-react';
import { motion } from 'motion/react';

const EMPLOYEES = [
  { id: 'E-1', name: 'Dr. Sarah Johnson', role: 'Chief Pathologist', dept: 'Pathology', status: 'On Duty', joined: '2022-03-15' },
  { id: 'E-2', name: 'John Staff', role: 'Senior Lab Scientist', dept: 'Hematology', status: 'On Break', joined: '2023-01-10' },
  { id: 'E-3', name: 'Mercy Alowo', role: 'Receptionist', dept: 'Front Desk', status: 'Off Duty', joined: '2024-02-05' },
];

export function HumanResources() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-serif">Human Capital</h1>
          <p className="text-slate-500">Manage staff records, attendance, and payroll compliance.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-sm">
             <CalendarDays className="w-4 h-4" />
             Roster
           </button>
           <button className="flex items-center gap-2 bg-brand text-white px-6 py-2 rounded-xl font-medium hover:bg-brand-light transition-all shadow-lg shadow-brand/10 text-sm">
             <UserCheck className="w-4 h-4" />
             Add Employee
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
           <Users className="w-5 h-5 text-accent mb-4" />
           <div className="text-2xl font-bold">24</div>
           <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Total Staff</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
           <Clock className="w-5 h-5 text-green-600 mb-4" />
           <div className="text-2xl font-bold">18</div>
           <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Currently Active</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
           <CreditCard className="w-5 h-5 text-blue-600 mb-4" />
           <div className="text-2xl font-bold">$12.4k</div>
           <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Est. Monthly Payroll</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
           <Briefcase className="w-5 h-5 text-amber-600 mb-4" />
           <div className="text-2xl font-bold">3</div>
           <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Open Roles</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold">Staff Directory</h3>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="bg-slate-50/50">
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Employee</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Department</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Join Date</th>
                     <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Status</th>
                     <th className="px-6 py-4"></th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {EMPLOYEES.map(emp => (
                    <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-[10px]">{emp.name[0]}</div>
                             <div>
                                <div className="text-sm font-bold">{emp.name}</div>
                                <div className="text-[10px] text-slate-500">{emp.role}</div>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded text-slate-600">{emp.dept}</span>
                       </td>
                       <td className="px-6 py-4 text-xs text-slate-500">{emp.joined}</td>
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                             <div className={`w-1.5 h-1.5 rounded-full ${
                               emp.status === 'On Duty' ? 'bg-green-500' : 
                               emp.status === 'On Break' ? 'bg-amber-500' : 'bg-slate-300'
                             }`} />
                             <span className="text-[11px] font-bold text-slate-600">{emp.status}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                             <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400" title="Records"><FileText className="w-4 h-4" /></button>
                             <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><MoreVertical className="w-4 h-4" /></button>
                          </div>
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
