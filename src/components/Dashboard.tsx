import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  TestTube2, 
  Activity, 
  TrendingUp,
  AlertCircle,
  Clock,
  CheckCircle2
} from 'lucide-react';

const STATS = [
  { label: 'Total Patients', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Pending Tests', value: '42', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Results Ready', value: '115', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Critical Alerts', value: '3', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
];

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-slate-500">Real-time statistics and operational insights for today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <TrendingUp className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h2 className="text-2xl font-bold tracking-tight mt-1">{stat.value}</h2>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Lab Activity</h3>
            <button className="text-sm text-accent font-medium hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 shrink-0">
                    {['SJ', 'MP', 'TK', 'WL', 'RB'][i]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Full Blood Count</h4>
                    <p className="text-xs text-slate-500">Patient: Sarah Jenkins • MRN: 48293</p>
                  </div>
                </div>
                <div className="flex items-center justify-between w-full sm:w-auto gap-3 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    i === 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {i === 0 ? 'Processing' : 'Completed'}
                  </span>
                  <span className="text-[10px] text-slate-400">2h ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-brand text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
              <Activity className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-serif italic mb-4">Laboratory Quality Control</h3>
            <p className="text-slate-400 text-sm leading-relaxed"> All local analyzers are currently within calibration targets. Next scheduled maintenance in 12 days.</p>
          </div>
          <div className="mt-8 relative z-10">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Overall Accuracy</span>
              <span className="font-mono">99.8%</span>
            </div>
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '99.8%' }}
                className="h-full bg-accent"
              />
            </div>
          </div>
          {/* Decorative backdrop */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
}
