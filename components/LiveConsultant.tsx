
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, PhoneOff, User, Bot, Volume2, Info } from 'lucide-react';
import { getGeminiClient } from '../geminiService';

const LiveConsultant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleCall = () => {
    if (!isActive) {
      setIsActive(true);
      setMessages([{ role: 'bot', text: "Hello! I'm your Pharma-Nova Virtual Assistant. How can I help you with your health concerns today?" }]);
    } else {
      setIsActive(false);
      setMessages([]);
    }
  };

  const simulateChat = (userText: string) => {
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: "I've analyzed your input. Based on recent medical literature, this could be associated with your activity level. I've noted this in your trends. Shall we check your vitals?" 
      }]);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      <div className="bg-gradient-to-br from-pink-400 to-sky-400 rounded-3xl p-8 mb-6 text-white relative overflow-hidden shadow-xl shadow-pink-100 border border-white/20">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30 shadow-inner">
            {isActive ? (
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 h-8 bg-white rounded-full animate-bounce" 
                    style={{ animationDelay: `${i * 0.1}s`, opacity: 0.8 }}
                  />
                ))}
              </div>
            ) : (
              <Bot className="w-16 h-16 text-white drop-shadow-md" />
            )}
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 drop-shadow-sm">Voice AI Consultation</h3>
            <p className="text-white/80 mb-6 max-w-md text-sm leading-relaxed">Instantly connect with our clinical AI for triage and lifestyle health guidance via secure voice link.</p>
            <button 
              onClick={toggleCall}
              className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 mx-auto md:mx-0 shadow-lg ${
                isActive ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-white text-sky-600 hover:bg-sky-50'
              }`}
            >
              {isActive ? <PhoneOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              {isActive ? 'Disconnect' : 'Connect to Assistant'}
            </button>
          </div>
        </div>
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-sky-300/20 rounded-full blur-3xl" />
      </div>

      {isActive && (
        <div className="flex-1 bg-white/95 backdrop-blur-sm rounded-3xl border border-pink-100 shadow-sm flex flex-col overflow-hidden animate-in zoom-in duration-500">
          <div className="p-4 border-b border-pink-50 flex items-center justify-between bg-pink-50/10">
            <div className="flex items-center gap-2 text-slate-500">
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-pink-400">Live AI Session</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 hover:bg-pink-50 rounded-xl transition-colors text-slate-300 hover:text-pink-400"><Volume2 className="w-5 h-5" /></button>
              <button className="p-2 hover:bg-sky-50 rounded-xl transition-colors text-slate-300 hover:text-sky-400"><Info className="w-5 h-5" /></button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                    msg.role === 'user' ? 'bg-sky-500' : 'bg-pink-50 border border-pink-100'
                  }`}>
                    {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-pink-400" />}
                  </div>
                  <div className={`p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.role === 'user' ? 'bg-sky-500 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-pink-50 shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-white border-t border-pink-50">
            <div className="flex items-center gap-3 bg-slate-50/50 rounded-2xl p-2 border border-pink-100 shadow-inner">
              <button 
                onClick={() => setIsListening(!isListening)}
                className={`p-3 rounded-xl transition-all ${isListening ? 'bg-pink-100 text-pink-500' : 'text-slate-300 hover:text-sky-400'}`}
              >
                {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              <input 
                type="text" 
                placeholder={isListening ? "Assistant is listening..." : "Talk to Pharma-Nova..."}
                className="flex-1 bg-transparent border-none outline-none text-slate-600 px-2 placeholder:text-slate-300 text-sm font-medium"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    simulateChat(e.currentTarget.value);
                    e.currentTarget.value = '';
                  }
                }}
              />
              <button className="bg-gradient-to-r from-sky-400 to-sky-500 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-sky-100 hover:scale-[1.02] transition-transform">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveConsultant;
