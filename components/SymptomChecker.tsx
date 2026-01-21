
import React, { useState } from 'react';
import { Send, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { analyzeSymptoms } from '../geminiService';
import { SymptomAnalysis } from '../types';

const SymptomChecker: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SymptomAnalysis | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    try {
      const data = await analyzeSymptoms(input);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const severityColors = {
    Low: 'bg-green-100 text-green-700 border-green-200',
    Moderate: 'bg-sky-100 text-sky-700 border-sky-200',
    High: 'bg-pink-100 text-pink-700 border-pink-200',
    Emergency: 'bg-rose-500 text-white animate-pulse',
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/95 rounded-2xl shadow-sm border border-pink-100 p-6">
        <h3 className="text-lg font-bold mb-4 text-slate-800">How are you feeling today?</h3>
        <p className="text-slate-500 mb-6 text-sm">Describe your symptoms in detail (e.g., "I have a sharp pain in my lower back for 2 days").</p>
        
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-32 p-4 bg-pink-50/30 rounded-xl border border-pink-100 focus:ring-2 focus:ring-sky-300 focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-300 text-slate-700"
            placeholder="Type your symptoms here..."
          />
          <button
            disabled={isLoading || !input.trim()}
            type="submit"
            className="absolute bottom-4 right-4 bg-sky-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-lg shadow-sky-100 hover:shadow-sky-200"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Analyze
          </button>
        </form>
      </div>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white/95 rounded-2xl shadow-sm border border-pink-100 overflow-hidden">
            <div className="p-6 border-b border-pink-50 flex justify-between items-center bg-pink-50/20">
              <h4 className="font-bold text-slate-800">Pharma-Nova Analysis</h4>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${severityColors[result.severity]}`}>
                Severity: {result.severity}
              </span>
            </div>
            
            <div className="p-6 grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="flex items-center gap-2 text-sm font-bold text-sky-600 mb-4">
                  <AlertCircle className="w-4 h-4" />
                  POTENTIAL CONDITIONS
                </h5>
                <ul className="space-y-2">
                  {result.potentialConditions.map((condition, i) => (
                    <li key={i} className="flex items-center gap-3 p-3 bg-sky-50/50 rounded-lg text-slate-700 text-sm border border-sky-100">
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
                      {condition}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="flex items-center gap-2 text-sm font-bold text-pink-600 mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  RECOMMENDATIONS
                </h5>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 bg-pink-50/50 rounded-lg text-slate-700 text-sm border border-pink-100">
                      <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center bg-pink-100 text-pink-600 rounded-full text-[10px] font-bold">
                        {i + 1}
                      </div>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-slate-50/80 p-6 border-t border-pink-50">
              <p className="text-[10px] text-slate-400 italic leading-relaxed text-center">
                {result.disclaimer}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;
