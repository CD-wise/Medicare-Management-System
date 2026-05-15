import React from 'react';
import { 
  ArrowRight as ArrowIcon, 
  Bell, 
  UserCircle, 
  Microscope, 
  ArrowUpRight, 
  BarChart3, 
  CheckCircle2, 
  Brain, 
  ShieldCheck, 
  Lock 
} from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onLoginClick: () => void;
}

export function LandingPage({ onLoginClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-surface font-sans selection:bg-accent selection:text-white flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md">
        <div className="flex justify-between items-center h-16 px-8 lg:px-16 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2">
            <Microscope className="w-6 h-6 text-brand" />
          </div>
          <div className="flex items-center gap-8">
            <button 
              onClick={onLoginClick}
              className="text-[10px] font-mono uppercase tracking-[0.2em] text-outline hover:text-brand transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={onLoginClick}
              className="bg-brand text-white px-8 py-3 font-mono text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-sm"
            >
              Consult
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col mt-16">
        {/* Minimal Hero */}
        <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-8 lg:px-16 py-32 overflow-hidden">
          <div className="relative z-10 text-center max-w-4xl space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 px-4"
            >
              <p className="font-mono text-[9px] sm:text-[10px] text-accent tracking-[0.4em] uppercase">
                Biological Intelligence
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl leading-[1.1] tracking-tight">
                Healthcare, <br />
                <span className="italic font-bold text-brand">Re-Engineered</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-outline max-w-xl mx-auto leading-relaxed border-l border-outline-variant pl-6 sm:pl-8 py-2 text-left md:text-center md:border-l-0 md:pl-0 px-4"
            >
              BioPath Labs provides high-precision clinical diagnostics powered by predictive molecular intelligence.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 pt-4 px-8"
            >
              <button 
                onClick={onLoginClick}
                className="bg-brand text-white px-8 sm:px-12 py-4 sm:py-5 font-mono text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-transform hover:scale-[1.02]"
              >
                Access Portal <ArrowIcon className="w-4 h-4" />
              </button>
              <button className="border border-outline-variant px-8 sm:px-12 py-4 sm:py-5 font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-white transition-all">
                Test Menu
              </button>
            </motion.div>
          </div>

          {/* Minimal grid background */}
          <div className="absolute inset-0 institutional-grid opacity-30 pointer-events-none" />
          

        </section>

        {/* Minimal Information Section */}
        <section className="py-32 px-8 lg:px-16 max-w-[1440px] mx-auto w-full border-t border-outline-variant/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-accent font-bold uppercase tracking-widest">Precision</span>
              <h3 className="font-serif italic text-2xl">Molecular Diagnostics</h3>
              <p className="text-sm text-outline leading-relaxed">Advanced genomic sequencing and biomarker analysis for early metabolic detection.</p>
            </div>
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-accent font-bold uppercase tracking-widest">Clinical</span>
              <h3 className="font-serif italic text-2xl">Pathology Intelligence</h3>
              <p className="text-sm text-outline leading-relaxed">Automated high-throughput assays providing definitive results with digital verification.</p>
            </div>
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-accent font-bold uppercase tracking-widest">Digital</span>
              <h3 className="font-serif italic text-2xl">Patient Portal</h3>
              <p className="text-sm text-outline leading-relaxed">Secure, real-time access to clinical data, history, and AI-assisted health insights.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-8 lg:px-16 border-t border-outline-variant/30 bg-surface">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Microscope className="w-5 h-5 text-brand" />
            <span className="font-serif italic font-bold text-lg text-brand">BioPath</span>
          </div>
          <div className="flex gap-12 font-mono text-[9px] text-outline uppercase tracking-widest">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Legal</a>
            <a href="#" className="hover:text-accent transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4 text-outline/40">
            <ShieldCheck className="w-4 h-4" />
            <Lock className="w-4 h-4" />
          </div>
        </div>
      </footer>
    </div>
  );
}
