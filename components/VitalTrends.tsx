
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Heart, Thermometer, Wind, Droplets } from 'lucide-react';

const mockData = [
  { time: '08:00', heartRate: 72, temp: 98.6, oxygen: 98, bp: 120 },
  { time: '10:00', heartRate: 75, temp: 98.4, oxygen: 99, bp: 122 },
  { time: '12:00', heartRate: 88, temp: 98.8, oxygen: 97, bp: 125 },
  { time: '14:00', heartRate: 82, temp: 99.1, oxygen: 98, bp: 121 },
  { time: '16:00', heartRate: 70, temp: 98.7, oxygen: 99, bp: 118 },
  { time: '18:00', heartRate: 68, temp: 98.5, oxygen: 98, bp: 115 },
  { time: '20:00', heartRate: 71, temp: 98.6, oxygen: 99, bp: 119 },
];

const VitalTrends: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Vitals Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Heart Rate', value: '72', unit: 'bpm', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-50' },
          { label: 'Temperature', value: '98.6', unit: '°F', icon: Thermometer, color: 'text-sky-500', bg: 'bg-sky-50' },
          { label: 'Oxygen Sat.', value: '98', unit: '%', icon: Wind, color: 'text-sky-400', bg: 'bg-sky-50/50' },
          { label: 'Hydration', value: 'Optimal', unit: '', icon: Droplets, color: 'text-pink-400', bg: 'bg-pink-50/50' },
        ].map((vital, i) => (
          <div key={i} className="bg-white/95 p-6 rounded-2xl shadow-sm border border-pink-100">
            <div className={`w-10 h-10 ${vital.bg} rounded-xl flex items-center justify-center mb-4`}>
              <vital.icon className={`w-6 h-6 ${vital.color}`} />
            </div>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{vital.label}</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-slate-800">{vital.value}</span>
              <span className="text-xs text-slate-400">{vital.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Chart */}
      <div className="bg-white/95 rounded-2xl shadow-sm border border-pink-100 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h4 className="text-lg font-bold text-slate-800">Vital Health History</h4>
            <p className="text-xs text-slate-400">Continuous monitoring metrics</p>
          </div>
          <select className="bg-pink-50 border border-pink-100 rounded-lg px-3 py-1 text-xs outline-none text-pink-600 font-medium">
            <option>Today</option>
            <option>Last 7 Days</option>
          </select>
        </div>
        
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorPink" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f472b6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f472b6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fff1f2" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#f472b6', fontWeight: 500}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#f472b6', fontWeight: 500}}
                dx={-10}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: '1px solid #fbcfe8', boxShadow: '0 10px 15px -3px rgba(244, 114, 182, 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
              />
              <Area 
                type="monotone" 
                dataKey="heartRate" 
                stroke="#f472b6" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorPink)" 
              />
              <Area 
                type="monotone" 
                dataKey="temp" 
                stroke="#38bdf8" 
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default VitalTrends;
