import React from 'react';
import { 
  Building2, 
  Bell, 
  ShieldCheck, 
  Database, 
  Globe, 
  Smartphone,
  ChevronRight,
  UserCircle2
} from 'lucide-react';

const SETTINGS_GROUPS = [
  {
    title: 'Laboratory config',
    items: [
      { id: 'profile', icon: Building2, label: 'Institution Profile', desc: 'Name, logo, and branch details' },
      { id: 'compliance', icon: ShieldCheck, label: 'Data & Privacy', desc: 'HIPAA rules and audit log retention' },
      { id: 'storage', icon: Database, label: 'LIMS Database', desc: 'Archiving and backup intervals' },
    ]
  },
  {
    title: 'App Experience',
    items: [
      { id: 'notifications', icon: Bell, label: 'Alert engine', desc: 'SMS, Email, and WhatsApp triggers' },
      { id: 'portal', icon: Globe, label: 'Patient Portal', desc: 'Self-service and booking rules' },
      { id: 'mobile', icon: Smartphone, label: 'Mobile Sync', desc: 'Biometric auth and offline caching' },
    ]
  }
];

export function SettingsModule() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-serif">System Settings</h1>
        <p className="text-slate-500">Global laboratory configuration and administrative controls.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
         <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-brand flex items-center justify-center">
               <UserCircle2 className="w-12 h-12 text-accent" />
            </div>
            <div>
               <h2 className="text-xl font-bold tracking-tight">Super Administrator</h2>
               <p className="text-sm text-slate-500">captainwise870@gmail.com • Last login: 14m ago</p>
               <button className="mt-3 text-xs font-bold text-accent hover:underline uppercase tracking-widest">Update Security Profile</button>
            </div>
         </div>

         <div className="p-8 space-y-10 text-brand">
            {SETTINGS_GROUPS.map(group => (
              <div key={group.title}>
                 <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">{group.title}</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.items.map(item => (
                      <button key={item.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-all text-left group">
                         <div className="p-3 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                            <item.icon className="w-5 h-5 text-slate-500 group-hover:text-accent" />
                         </div>
                         <div className="flex-1">
                            <div className="text-sm font-bold">{item.label}</div>
                            <div className="text-[10px] text-slate-400">{item.desc}</div>
                         </div>
                         <ChevronRight className="w-4 h-4 text-slate-300 transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                 </div>
              </div>
            ))}
         </div>

         <div className="p-8 bg-slate-900 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
               <span className="text-xs text-slate-400 font-mono">Infrastructure version v1.2.4-stable</span>
            </div>
            <button className="px-6 py-2 bg-white/10 text-white rounded-xl text-xs font-bold hover:bg-white/20 transition-all border border-white/10">Restart Node Services</button>
         </div>
      </div>
    </div>
  );
}
