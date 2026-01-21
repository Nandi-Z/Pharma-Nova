
import React, { useState } from 'react';
import { 
  Activity, 
  Stethoscope, 
  Image as ImageIcon, 
  Mic, 
  LayoutDashboard,
  ShieldAlert,
  Menu,
  X,
  Heart
} from 'lucide-react';
import SymptomChecker from './components/SymptomChecker';
import ImageAnalyzer from './components/ImageAnalyzer';
import VitalTrends from './components/VitalTrends';
import LiveConsultant from './components/LiveConsultant';
import { HealthTask } from './types';

const App: React.FC = () => {
  const [activeTask, setActiveTask] = useState<HealthTask>(HealthTask.SYMPTOM_CHECKER);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: HealthTask.SYMPTOM_CHECKER, label: 'Symptom Checker', icon: Stethoscope },
    { id: HealthTask.IMAGE_ANALYSIS, label: 'Medical Imaging', icon: ImageIcon },
    { id: HealthTask.VITAL_TRENDS, label: 'Vital Trends', icon: Activity },
    { id: HealthTask.LIVE_CONSULT, label: 'Live Consultant', icon: Mic },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile Menu Overlay */}
      {!isSidebarOpen && (
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white/90 rounded-lg shadow-md border border-pink-100"
        >
          <Menu className="w-6 h-6 text-pink-500" />
        </button>
      )}

      {/* Sidebar */}
      <aside className={`
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed lg:relative z-40 w-64 h-full bg-white/95 backdrop-blur-sm border-r border-pink-100 transition-transform duration-300 ease-in-out
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-pink-500 rounded-lg shadow-sm shadow-pink-200">
                <Heart className="w-6 h-6 text-white fill-current" />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">Pharma-Nova</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
              <X className="w-6 h-6 text-slate-400 hover:text-pink-500 transition-colors" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTask(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${activeTask === item.id 
                    ? 'bg-sky-50 text-sky-600 font-semibold shadow-inner' 
                    : 'text-slate-500 hover:bg-pink-50 hover:text-pink-600'}
                `}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 mt-auto">
            <div className="bg-pink-50 rounded-xl p-4 border border-pink-100">
              <div className="flex items-center gap-2 mb-2 text-pink-700 font-semibold">
                <ShieldAlert className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Disclaimer</span>
              </div>
              <p className="text-[10px] text-pink-600 leading-relaxed">
                Pharma-Nova is an AI prototype and NOT a diagnostic tool. Always consult a healthcare professional for medical advice.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-pink-100 px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">
            {navItems.find(n => n.id === activeTask)?.label}
          </h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-medium text-slate-700">Demo Patient</span>
              <span className="text-xs text-slate-400">ID: #PN-7742</span>
            </div>
            <img src="https://picsum.photos/40/40?grayscale" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-pink-200 shadow-sm" />
          </div>
        </header>

        <div className="p-8 max-w-5xl mx-auto">
          <div className="bg-white/40 backdrop-blur-[2px] rounded-3xl p-1">
            {activeTask === HealthTask.SYMPTOM_CHECKER && <SymptomChecker />}
            {activeTask === HealthTask.IMAGE_ANALYSIS && <ImageAnalyzer />}
            {activeTask === HealthTask.VITAL_TRENDS && <VitalTrends />}
            {activeTask === HealthTask.LIVE_CONSULT && <LiveConsultant />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
