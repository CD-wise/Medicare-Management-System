import React, { useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PatientCRM } from './components/PatientCRM';
import { Laboratory } from './components/Laboratory';
import { Finance } from './components/Finance';
import { Inventory } from './components/Inventory';
import { HumanResources } from './components/HumanResources';
import { SettingsModule } from './components/Settings';
import { Appointments } from './components/Appointments';
import { PatientPortal } from './components/PatientPortal';
import { LandingPage } from './components/LandingPage';
import { UserRole } from './types';
import { LogIn, LogOut, Microscope, Menu as MenuIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { user, login, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAuth, setShowAuth] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-surface">
        <Microscope className="w-12 h-12 text-accent animate-pulse mb-4" />
        <p className="text-slate-500 font-medium">Initializing MLMS Infrastructure...</p>
      </div>
    );
  }

  if (!user && !showAuth) {
    return <LandingPage onLoginClick={() => setShowAuth(true)} />;
  }

  if (!user && showAuth) {
    return (
      <div className="h-screen w-screen flex flex-col bg-surface overflow-y-auto">
        <nav className="p-6">
           <button 
             onClick={() => setShowAuth(false)}
             className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-brand transition-colors flex items-center gap-2"
           >
              ← Back to Site
           </button>
        </nav>
        <div className="flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
          <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xl">
          <div className="flex flex-col items-center mb-6 sm:mb-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-brand rounded-xl sm:rounded-2xl flex items-center justify-center mb-4">
              <Microscope className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-center">Medical Laboratory Management</h1>
            <p className="text-slate-500 text-xs sm:text-sm text-center mt-2">Secure access for authorized personnel and patients.</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => {
                login(UserRole.PATIENT);
                setActiveTab('portal');
              }}
              className="w-full py-4 sm:py-5 px-6 bg-accent text-white rounded-xl sm:rounded-2xl font-bold flex items-center justify-between group hover:scale-[1.02] transition-all shadow-lg shadow-accent/20"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm sm:text-base">Access <span className="underline">Patient Portal</span></span>
              </div>
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="relative py-4">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
               <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold tracking-widest">Internal Staff</span></div>
            </div>

            <button 
              onClick={() => login(UserRole.SUPER_ADMIN)}
              className="w-full py-4 px-6 bg-brand text-white rounded-xl font-medium flex items-center justify-between group hover:bg-brand-light transition-all"
            >
              <span>Login as <span className="text-accent underline">Super Admin</span></span>
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => login(UserRole.LAB_SCIENTIST)}
              className="w-full py-4 px-6 bg-slate-100 text-brand rounded-xl font-medium flex items-center justify-between group hover:bg-slate-200 transition-all border border-slate-200"
            >
              <span>Login as <span className="font-bold">Lab Scientist</span></span>
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col items-center gap-2">
             <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Standard of Excellence</p>
             <div className="flex gap-4">
               {/* Placeholders for logos */}
               <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[8px] font-bold text-slate-300">CLIA</div>
               <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[8px] font-bold text-slate-300">ISO</div>
               <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[8px] font-bold text-slate-300">CAP</div>
             </div>
          </div>
        </div>
      </div>
    </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'portal':
        return <PatientPortal />;
      case 'appointments':
        return <Appointments />;
      case 'patients':
        return <PatientCRM />;
      case 'lab':
        return <Laboratory />;
      case 'billing':
        return <Finance />;
      case 'inventory':
        return <Inventory />;
      case 'hr':
        return <HumanResources />;
      case 'settings':
        return <SettingsModule />;
      case 'messages':
        return <div className="p-8 text-center text-slate-500">Secure Messaging Module Loaded (Draft)</div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-surface flex-col lg:flex-row overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(id) => {
          setActiveTab(id);
          setIsMobileSidebarOpen(false);
        }} 
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />
      
      {/* Mobile Header */}
      <div className="lg:hidden h-16 bg-brand flex items-center justify-between px-4 sticky top-0 z-40 shrink-0">
        <div className="flex items-center gap-2">
          <Microscope className="w-6 h-6 text-accent" />
          <span className="font-serif font-bold text-lg text-white">MLMS</span>
        </div>
        <button 
          onClick={() => setIsMobileSidebarOpen(true)}
          className="p-2 text-white hover:bg-white/10 rounded-lg"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      <main className="flex-1 overflow-y-auto institutional-grid p-4 sm:p-8 lg:p-12 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
