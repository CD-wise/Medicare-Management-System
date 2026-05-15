import React from 'react';
import { 
  Activity, 
  FileText, 
  Calendar, 
  MessageSquare, 
  CreditCard,
  Download,
  AlertCircle,
  ArrowRight,
  User2,
  Clock,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../AuthContext';

export function PatientPortal() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-10 pb-20 px-0 sm:px-4">
      {/* Welcome Hero */}
      <section className="bg-brand text-white rounded-none sm:rounded-3xl p-6 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="relative z-10 max-w-xl">
           <h1 className="text-3xl sm:text-5xl font-serif font-bold italic mb-4 leading-tight">Welcome back, <span className="text-accent underline decoration-4 underline-offset-8">{(user?.name || 'Patient').split(' ')[0]}</span>.</h1>
           <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">Maintain full control over your health records. Your latest results are ready for review.</p>
           <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-accent/20 w-full sm:w-auto">
                 <Calendar className="w-5 h-5" />
                 Book Appointment
              </button>
              <button className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-xl font-bold border border-white/10 transition-all w-full sm:w-auto">
                 Contact Doctor
              </button>
           </div>
        </div>
        <div className="hidden lg:block relative z-10 shrink-0">
           <div className="w-64 h-64 bg-accent/10 rounded-full flex items-center justify-center p-8 border border-white/5 backdrop-blur-xl">
              <Activity className="w-32 h-32 text-accent" />
           </div>
        </div>
        {/* Backdrop patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -ml-32 -mb-32" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Lab Processing */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm overflow-hidden relative">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                   <h3 className="text-lg sm:text-xl font-bold tracking-tight">Active Test Status</h3>
                   <p className="text-sm text-slate-500">Real-time update from our laboratory.</p>
                </div>
                <div className="flex items-center gap-2 text-accent">
                  <span className="text-xs font-bold uppercase tracking-widest">Live Updates</span>
                  <AlertCircle className="w-5 h-5 animate-pulse" />
                </div>
             </div>
             
             <div className="relative">
                <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-slate-100" />
                <div className="space-y-8 sm:space-y-10 pl-10 sm:pl-12">
                   {[
                     { label: 'Sample Collected', date: 'Sat, 9:20 AM', status: 'Completed', icon: ShieldCheck },
                     { label: 'Analyzing Sample', date: 'Sat, 11:45 AM', status: 'Active', icon: Activity },
                     { label: 'Result Verification', date: 'Awaiting', status: 'Pending', icon: Clock },
                   ].map((step, i) => (
                     <div key={step.label} className="relative">
                        <div className={`absolute -left-[38px] sm:-left-[45px] top-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center z-10 border-4 border-white ${
                          step.status === 'Completed' ? 'bg-green-500 text-white' : 
                          step.status === 'Active' ? 'bg-accent animate-ping' : 'bg-slate-200 text-slate-400'
                        }`}>
                           {step.status === 'Completed' && <ShieldCheck className="w-3 h-3" />}
                        </div>
                        {step.status === 'Active' && <div className="absolute -left-[38px] sm:-left-[45px] top-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-accent z-10 border-4 border-white" />}
                        
                        <div>
                           <h4 className={`font-bold ${step.status === 'Pending' ? 'text-slate-400' : 'text-brand'}`}>{step.label}</h4>
                           <p className="text-xs text-slate-500 font-medium mt-0.5">{step.date}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Test History Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
             <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg transition-all group">
                <div>
                   <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                      <FileText className="w-6 h-6" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Detailed Results</h3>
                   <p className="text-xs text-slate-500 leading-relaxed">Download certified PDF reports with digital signatures from our pathologists.</p>
                </div>
                <button className="mt-8 flex items-center justify-between py-3 px-4 bg-slate-50 rounded-xl font-bold text-xs group-hover:bg-brand group-hover:text-white transition-all uppercase tracking-widest">
                   Access Archives
                   <ArrowRight className="w-4 h-4" />
                </button>
             </div>
             <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg transition-all group">
                <div>
                   <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                      <CreditCard className="w-6 h-6" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Billing & Invoices</h3>
                   <p className="text-xs text-slate-500 leading-relaxed">View payment history, download receipts, and settle outstanding balances securely.</p>
                </div>
                <button className="mt-8 flex items-center justify-between py-3 px-4 bg-slate-50 rounded-xl font-bold text-xs group-hover:bg-brand group-hover:text-white transition-all uppercase tracking-widest">
                   Manage Finance
                   <ArrowRight className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
           {/* Upcoming Visit Card */}
           <div className="bg-brand-light rounded-3xl border border-white/5 p-8 text-white relative overflow-hidden">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                 <Calendar className="w-5 h-5 text-accent" />
                 Next Visit
              </h3>
              <div className="space-y-4 relative z-10">
                 <div className="flex items-center gap-4">
                    <div className="text-3xl font-serif italic text-accent">05</div>
                    <div>
                       <div className="font-bold">Wednesday, May</div>
                       <div className="text-xs text-slate-400 font-mono">10:30 AM • 4th Floor Lab</div>
                    </div>
                 </div>
                 <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs leading-relaxed text-slate-400">
                    <span className="font-bold text-white">Preparations:</span> Please fast for 8 hours prior to arrival. Drink plenty of water.
                 </div>
              </div>
              <button className="w-full mt-6 py-3 px-4 bg-white/10 hover:bg-white text-brand hover:text-brand font-bold text-xs rounded-xl transition-all border border-white/10 uppercase tracking-widest">
                 Reschedule
              </button>
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
           </div>

           {/* Quick Actions List */}
           <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">Secure Support</h3>
              <div className="space-y-2">
                 {[
                   { label: 'Laboratory Messaging', icon: MessageSquare, desc: 'Talk to lab staff' },
                   { label: 'Telemedicine Session', icon: ExternalLink, desc: 'Digital consult' },
                   { label: 'My Profiles & ID', icon: User2, desc: 'Personal details' },
                 ].map((item) => (
                   <button key={item.label} className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-all rounded-2xl group text-left">
                      <div className="p-2 border border-slate-100 rounded-xl group-hover:border-accent/40 bg-white shadow-sm">
                         <item.icon className="w-5 h-5 text-slate-400 group-hover:text-accent" />
                      </div>
                      <div className="flex-1">
                         <div className="text-sm font-bold">{item.label}</div>
                         <div className="text-[10px] text-slate-500">{item.desc}</div>
                      </div>
                   </button>
                 ))}
              </div>
           </div>

           {/* Health Summary Card */}
           <div className="bg-surface border border-slate-200 rounded-3xl p-8 relative overflow-hidden">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 font-mono">Trends</h3>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-xs mb-2">
                       <span className="font-medium">Recent Glucose Level</span>
                       <span className="font-bold text-green-600">Optimal</span>
                    </div>
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-green-500 w-[65%]" />
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs mb-2">
                       <span className="font-medium">Iron Saturation</span>
                       <span className="font-bold text-amber-600">Stable</span>
                    </div>
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-amber-500 w-[42%]" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
