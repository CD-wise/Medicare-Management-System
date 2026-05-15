import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  User, 
  Video, 
  MapPin,
  CheckCircle2,
  XCircle,
  MoreHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Appointment } from '../types';

const MOCK_APPOINTMENTS: Appointment[] = [
  { id: '1', patientId: 'p1', patientName: 'Sarah Jenkins', date: '2026-05-02', time: '09:00 AM', type: 'Walk-in', status: 'Completed', createdAt: Date.now() },
  { id: '2', patientId: 'p2', patientName: 'James Wilson', date: '2026-05-02', time: '10:30 AM', type: 'Online', status: 'Scheduled', createdAt: Date.now() },
  { id: '3', patientId: 'p3', patientName: 'Anita Bvumbe', date: '2026-05-02', time: '01:15 PM', type: 'Doctor-referred', status: 'Scheduled', createdAt: Date.now() },
];

const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

export function Appointments() {
  const [view, setView] = useState<'Day' | 'Week' | 'Month'>('Day');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-serif">Appointment Center</h1>
          <p className="text-slate-500">Manage clinical schedules, consults, and sample collection slots.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-1 flex gap-1">
            {['Day', 'Week', 'Month'].map(v => (
              <button 
                key={v}
                onClick={() => setView(v as any)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  view === v ? 'bg-brand text-white' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-xl font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/10">
            <Plus className="w-4 h-4" />
            <span className="text-sm">New Booking</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Minicalendar / Filters */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
             <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-sm">May 2026</span>
                <div className="flex gap-2">
                   <button className="p-1 hover:bg-slate-50 rounded-md border border-slate-100"><ChevronLeft className="w-4 h-4 text-slate-400" /></button>
                   <button className="p-1 hover:bg-slate-50 rounded-md border border-slate-100"><ChevronRight className="w-4 h-4 text-slate-400" /></button>
                </div>
             </div>
             <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-slate-400 uppercase mb-4">
                <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
             </div>
             <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }).map((_, i) => (
                  <button 
                    key={i} 
                    className={`h-8 w-8 flex items-center justify-center rounded-lg text-xs font-medium transition-all ${
                      i + 1 === 2 ? 'bg-accent text-white font-bold' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
             </div>
          </div>

          <div className="bg-brand text-white rounded-2xl p-6 relative overflow-hidden">
             <div className="relative z-10">
               <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Capacity Alert</h4>
               <p className="text-sm leading-relaxed mb-4">Today is <span className="text-accent underline">High Demand</span>. Morning slots are fully booked. 4 STAT requests in queue.</p>
               <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <Clock className="w-3 h-3" />
                  Avg wait time: 14 mins
               </div>
             </div>
             <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Main Scheduler View */}
        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[700px]">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <h2 className="text-lg font-bold">Daily Schedule</h2>
                 <span className="text-xs px-2 py-1 bg-slate-100 text-slate-500 rounded-lg">Saturday, May 2</span>
              </div>
              <div className="flex gap-2">
                 <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-100"><MapPin className="w-4 h-4" /></button>
                 <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-100"><User className="w-4 h-4" /></button>
              </div>
           </div>

           <div className="flex-1 overflow-y-auto p-0 flex relative">
              {/* Times Sidebar */}
              <div className="w-20 border-r border-slate-100 shrink-0 bg-slate-50/50">
                 {TIME_SLOTS.map(time => (
                   <div key={time} className="h-24 px-3 flex items-start justify-center pt-4">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">{time}</span>
                   </div>
                 ))}
              </div>

              {/* Grid with Grid lines */}
              <div className="flex-1 relative institutional-grid">
                 {TIME_SLOTS.map((_, i) => (
                    <div key={i} className="h-24 border-b border-slate-100 w-full" />
                 ))}

                 {/* Appointments Overlay */}
                 <div className="absolute inset-0 p-4">
                    {MOCK_APPOINTMENTS.map((apt, i) => (
                      <motion.div 
                        key={apt.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`absolute left-4 right-4 rounded-xl border p-4 shadow-sm group hover:shadow-lg transition-all ${
                          apt.status === 'Completed' 
                            ? 'bg-slate-50 border-slate-200' 
                            : 'bg-white border-accent/20 hover:border-accent'
                        }`}
                        style={{ 
                          top: `${(i + 1) * 110}px`,
                          height: '90px'
                        }}
                      >
                         <div className="flex justify-between items-start">
                            <div className="flex gap-3">
                               <div className={`p-2 rounded-lg ${apt.status === 'Completed' ? 'bg-slate-200' : 'bg-accent/10 text-accent'}`}>
                                  {apt.type === 'Online' ? <Video className="w-4 h-4" /> : <User className="w-4 h-4" />}
                               </div>
                               <div>
                                  <div className={`font-bold text-sm ${apt.status === 'Completed' ? 'text-slate-400 line-through' : ''}`}>{apt.patientName}</div>
                                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter mt-0.5">{apt.type} • Consultation</div>
                               </div>
                            </div>
                            <div className="flex items-center gap-2">
                               {apt.status === 'Completed' ? (
                                 <CheckCircle2 className="w-4 h-4 text-green-500" />
                               ) : (
                                 <div className="flex items-center gap-1">
                                    <button className="p-1 hover:bg-green-50 rounded text-green-600"><CheckCircle2 className="w-4 h-4" /></button>
                                    <button className="p-1 hover:bg-red-50 rounded text-red-600"><XCircle className="w-4 h-4" /></button>
                                 </div>
                               )}
                               <button className="p-1 text-slate-300 hover:text-slate-500"><MoreHorizontal className="w-4 h-4" /></button>
                            </div>
                         </div>
                      </motion.div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
