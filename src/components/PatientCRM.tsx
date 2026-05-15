import React, { useState } from 'react';
import { Search, UserPlus, Filter, MoreVertical, FileText, History, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Patient } from '../types';

const MOCK_PATIENTS: Patient[] = [
  { id: '1', mrn: 'MRN-84920', firstName: 'Sarah', lastName: 'Jenkins', dob: '1985-05-12', gender: 'Female', phone: '0712 345 678', email: 'sarah.j@example.com', createdAt: Date.now() },
  { id: '2', mrn: 'MRN-10293', firstName: 'James', lastName: 'Wilson', dob: '1970-11-22', gender: 'Male', phone: '0723 456 789', email: 'james.w@example.com', createdAt: Date.now() },
  { id: '3', mrn: 'MRN-55021', firstName: 'Anita', lastName: 'Bvumbe', dob: '1992-02-14', gender: 'Female', phone: '0711 111 222', email: 'anita.b@example.com', createdAt: Date.now() },
];

export function PatientCRM() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = MOCK_PATIENTS.filter(p => 
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.mrn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Patient Records</h1>
          <p className="text-slate-500">Manage patient demographics, visit history, and clinical records.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-light transition-all shadow-lg shadow-brand/10">
          <UserPlus className="w-5 h-5" />
          <span>New Patient</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, MRN, phone..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-accent transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium">
          <Filter className="w-4 h-4 text-slate-500" />
          <span>Filters</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-200">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Patient / MRN</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Age/Gender</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Contact Info</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">
                      {patient.firstName[0]}{patient.lastName[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{patient.firstName} {patient.lastName}</div>
                      <div className="text-[10px] font-mono text-slate-400">{patient.mrn}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-medium">{new Date().getFullYear() - new Date(patient.dob).getFullYear()} yrs</div>
                  <div className="text-xs text-slate-500">{patient.gender}</div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-medium">{patient.phone}</div>
                  <div className="text-xs text-slate-400">{patient.email}</div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-accent transition-colors" title="View History">
                        <History className="w-4 h-4" />
                     </button>
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-accent transition-colors" title="Reports">
                        <FileText className="w-4 h-4" />
                     </button>
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                     </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPatients.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-500">No patients found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
