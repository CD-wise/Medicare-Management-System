import React, { useState } from 'react';
import { 
  Microscope, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  FlaskConical, 
  Search,
  ChevronRight,
  ClipboardCheck,
  Zap,
  MoreHorizontal,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TestStatus, TestRequest } from '../types';
import { analyzeTestResults } from '../services/geminiService';

const MOCK_REQUESTS: TestRequest[] = [
  { id: 'req-1', patientId: '1', patientName: 'Sarah Jenkins', testIds: ['t1', 't2'], requestedBy: 'Dr. Sarah Johnson', status: TestStatus.PROCESSING, priority: 'Urgent', requestedAt: Date.now() - 3600000 },
  { id: 'req-2', patientId: '2', patientName: 'James Wilson', testIds: ['t1'], requestedBy: 'Clinic Direct', status: TestStatus.COLLECTED, priority: 'STAT', requestedAt: Date.now() - 1800000 },
  { id: 'req-3', patientId: '3', patientName: 'Anita Bvumbe', testIds: ['t3'], requestedBy: 'Dr. Sarah Johnson', status: TestStatus.REQUESTED, priority: 'Routine', requestedAt: Date.now() - 7200000 },
];

export function Laboratory() {
  const [selectedRequest, setSelectedRequest] = useState<TestRequest | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAIAnalyze = async (testId: string, value: string) => {
    if (!value) return;
    setIsAnalyzing(true);
    const result = await analyzeTestResults(
      testId === 't1' ? 'Full Blood Count' : 'Selected Test',
      value,
      'mg/dL',
      'Standard'
    );
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-[calc(100vh-140px)]">
      {/* Left Column: Queue */}
      <div className="xl:col-span-5 flex flex-col gap-6 overflow-hidden">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lab Operations</h1>
          <p className="text-slate-500 text-sm">Monitor test queues and process clinical samples.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
             <div className="flex gap-1">
                {['All', 'Urgent', 'Routine'].map(tab => (
                  <button key={tab} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${tab === 'All' ? 'bg-brand text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
                    {tab}
                  </button>
                ))}
             </div>
             <Search className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
             {MOCK_REQUESTS.map((request) => (
               <button 
                 key={request.id}
                 onClick={() => setSelectedRequest(request)}
                 className={`w-full p-5 flex items-center justify-between text-left transition-all hover:bg-slate-50 relative ${selectedRequest?.id === request.id ? 'bg-accent/5' : ''}`}
               >
                 <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      request.priority === 'STAT' ? 'bg-red-50 text-red-600' : 
                      request.priority === 'Urgent' ? 'bg-amber-50 text-amber-600' : 
                      'bg-blue-50 text-blue-600'
                    }`}>
                      {request.priority === 'STAT' ? <Zap className="w-6 h-6" /> : <FlaskConical className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="font-bold text-sm flex items-center gap-2">
                        {request.patientName}
                        {request.priority === 'STAT' && <span className="text-[8px] bg-red-600 text-white px-1.5 py-0.5 rounded-full uppercase tracking-tighter">Emergency</span>}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {request.testIds.length} Tests • Ref: {request.id}
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                         <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                            <Clock className="w-3 h-3" />
                            {Math.floor((Date.now() - request.requestedAt) / 60000)}m ago
                         </div>
                         <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                            request.status === TestStatus.PROCESSING ? 'text-accent' : 
                            request.status === TestStatus.COLLECTED ? 'text-blue-600' : 
                            'text-slate-400'
                         }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                               request.status === TestStatus.PROCESSING ? 'bg-accent animate-pulse' : 
                               request.status === TestStatus.COLLECTED ? 'bg-blue-600' : 
                               'bg-slate-300'
                            }`} />
                            {request.status}
                         </div>
                      </div>
                    </div>
                 </div>
                 <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform ${selectedRequest?.id === request.id ? 'translate-x-1 text-accent' : ''}`} />
                 {selectedRequest?.id === request.id && (
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
                 )}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Right Column: Details & Entry */}
      <div className="xl:col-span-7 overflow-hidden">
        <AnimatePresence mode="wait">
          {selectedRequest ? (
            <motion.div 
              key={selectedRequest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center font-bold text-slate-400">
                    {selectedRequest.patientName.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedRequest.patientName}</h2>
                    <p className="text-xs text-slate-500">Requested by: {selectedRequest.requestedBy}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 text-xs font-bold bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">Print Barcode</button>
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><MoreHorizontal className="w-5 h-5" /></button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                 <section>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                      <Microscope className="w-3 h-3" />
                      Assigned Panels
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedRequest.testIds.map(testId => (
                        <div key={testId} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-accent/30 transition-all hover:bg-white hover:shadow-lg hover:shadow-slate-100">
                           <div className="flex items-center justify-between mb-4">
                             <div className="font-bold text-sm">{testId === 't1' ? 'Full Blood Count' : testId === 't2' ? 'Lipid Profile' : 'Chemistry Panel'}</div>
                             <ClipboardCheck className="w-4 h-4 text-slate-300 group-hover:text-accent" />
                           </div>
                           <div className="space-y-3">
                             <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center justify-between">
                                  Input Value
                                  <button 
                                    onClick={() => handleAIAnalyze(testId, '15.5')} 
                                    className="text-accent hover:underline lowercase font-normal"
                                  >
                                    {isAnalyzing ? 'Analyzing...' : 'AI Check'}
                                  </button>
                                </label>
                                <input 
                                  type="text" 
                                  placeholder="Enter reading..." 
                                  className="w-full mt-1 bg-transparent border-b border-slate-200 focus:border-accent py-1 font-mono text-sm outline-none"
                                />
                             </div>
                             <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                                <span>Range: 4.5 - 11.0 k/uL</span>
                                <span>Unit: mcL</span>
                             </div>
                           </div>
                        </div>
                      ))}
                    </div>
                 </section>

                 <section className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100">
                    <div className="flex items-start gap-4">
                       <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                       <div>
                          <h4 className="font-bold text-amber-900">Lab Assistant Note</h4>
                          <p className="text-sm text-amber-800/80 mt-1">Sample for MRN-84920 was collected 2h post-prandial. Please account for elevated glucose levels in final validation.</p>
                       </div>
                    </div>
                 </section>

                 <AnimatePresence>
                   {aiAnalysis && (
                     <motion.section 
                       initial={{ opacity: 0, height: 0 }}
                       animate={{ opacity: 1, height: 'auto' }}
                       exit={{ opacity: 0, height: 0 }}
                       className="bg-blue-900 text-white p-6 rounded-2xl relative overflow-hidden"
                     >
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                              <Zap className="w-3 h-3 fill-accent" />
                              AI Clinical Insight
                            </h4>
                            <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                              aiAnalysis.urgency === 'Critical' ? 'border-red-400 text-red-100 bg-red-500/20' : 
                              'border-accent/40 text-accent bg-accent/10'
                            }`}>
                              {aiAnalysis.urgency}
                            </span>
                          </div>
                          <p className="text-sm font-medium leading-relaxed">{aiAnalysis.significance}</p>
                          <div className="mt-4 pt-4 border-t border-white/10">
                            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Recommended Action</p>
                            <p className="text-xs text-slate-300">{aiAnalysis.nextSteps}</p>
                          </div>
                        </div>
                        <div className="absolute top-0 right-0 p-2">
                          <button onClick={() => setAiAnalysis(null)} className="text-white/20 hover:text-white"><X className="w-4 h-4" /></button>
                        </div>
                     </motion.section>
                   )}
                 </AnimatePresence>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
                 <div className="flex items-center gap-2 text-xs text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] animate-pulse" />
                    Analyzer Online: Beckmann LH-780
                 </div>
                 <div className="flex gap-4">
                    <button className="px-6 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all">Flag for Review</button>
                    <button className="px-8 py-2.5 rounded-xl bg-brand text-white text-sm font-bold hover:bg-brand-light transition-all shadow-lg shadow-brand/10">Publish Results</button>
                 </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 border-dashed p-12 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
                <Microscope className="w-10 h-10 text-slate-300" />
              </div>
              <h2 className="text-xl font-bold">No Request Selected</h2>
              <p className="text-slate-400 text-sm max-w-xs mt-2 mx-auto">Please select a test request from the queue to start processing samples or inputting results.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
