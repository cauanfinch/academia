
import React, { useEffect, useState } from 'react';
// Fix: Removed non-existent DailyMission import from the list below
import { UserStats } from '../types';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { 
  Flame, Zap, Trophy, Target, ChevronRight, 
  History, CheckCircle2, Circle, AlertTriangle, 
  Activity, Droplets, BatteryMedium, TrendingUp 
} from 'lucide-react';
import { getHealthTip } from '../services/gemini';
import { MOCK_TASKS } from '../constants';

const MOMENTUM_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: i,
  value: Math.floor(Math.random() * 10)
}));

interface DashboardViewProps {
  stats: UserStats;
}

const DashboardView: React.FC<DashboardViewProps> = ({ stats }) => {
  const [tip, setTip] = useState<string>("Analisando biomarcadores...");
  const [tasks, setTasks] = useState(MOCK_TASKS);
  
  useEffect(() => {
    getHealthTip(stats.goal).then(setTip);
  }, [stats.goal]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Bio-Readiness Header */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
        <div className="flex justify-between items-start relative z-10">
          <div className="space-y-1">
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <BatteryMedium size={14} className="text-lime-400" /> Prontidão do Atleta
            </h3>
            <div className="flex items-baseline gap-2">
              <span className={`text-5xl font-outfit font-black ${stats.recoveryScore > 80 ? 'text-lime-400' : 'text-amber-400'}`}>
                {stats.recoveryScore}%
              </span>
              <TrendingUp size={20} className="text-lime-500" />
            </div>
            <p className="text-xs text-slate-400 font-medium">Capacidade de carga total disponível.</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-100">{stats.biologicalAge} Anos</div>
            <div className="text-[10px] text-slate-500 uppercase font-black">Idade Biológica</div>
          </div>
        </div>
        
        <div className="mt-6 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {['Sono: 94%', 'HRV: 68ms', 'Stress: Baixo', 'Hidratação: 80%'].map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-[10px] font-bold text-slate-300 whitespace-nowrap">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Epic Daily Mission */}
      <section className="bg-gradient-to-br from-lime-400 to-lime-600 rounded-3xl p-6 text-slate-950 shadow-xl shadow-lime-500/20">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900/60">Missão Crítica</h4>
            <h3 className="text-2xl font-outfit font-black leading-tight">Quebra de Platô</h3>
          </div>
          <div className="p-2 bg-slate-950/10 rounded-xl">
            <Zap size={24} />
          </div>
        </div>
        <p className="text-sm font-medium mb-4">Execute o treino de Inferiores hoje com +2kg em cada série de agachamento.</p>
        <div className="w-full h-2 bg-slate-950/20 rounded-full mb-4">
          <div className="h-full bg-slate-950 w-0 rounded-full" />
        </div>
        {/* Navigation to Active Workout */}
        <button onClick={() => window.location.hash = 'active-workout'} className="w-full py-3 bg-slate-950 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all">
          ACEITAR DESAFIO
        </button>
      </section>

      {/* Momentum Heatmap (Simulado) */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-outfit font-bold text-lg">Vibe-Momentum</h3>
          <span className="text-[10px] font-bold text-lime-400">SCORE: {stats.consistencyScore}</span>
        </div>
        <div className="flex gap-1.5 justify-center">
          {MOMENTUM_DATA.map((d) => (
            <div 
              key={d.day}
              className={`w-4 h-8 rounded-sm ${
                d.value > 8 ? 'bg-lime-400' : 
                d.value > 5 ? 'bg-lime-900' : 
                d.value > 0 ? 'bg-slate-800' : 'bg-slate-950'
              }`}
            />
          ))}
        </div>
        <p className="text-center text-[10px] text-slate-500 mt-4 font-bold uppercase tracking-widest">
          Sua consistência está 12% maior que no último mês
        </p>
      </section>

      {/* Shortcut Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => window.location.hash = 'history'} className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex flex-col items-center text-center gap-2 group">
           <div className="p-3 bg-slate-800 rounded-2xl text-slate-400 group-hover:text-lime-400 group-hover:bg-lime-400/10 transition-all">
             <History size={24} />
           </div>
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Histórico</span>
        </button>
        <button onClick={() => window.location.hash = 'profile'} className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex flex-col items-center text-center gap-2 group">
           <div className="p-3 bg-slate-800 rounded-2xl text-lime-400 group-hover:bg-lime-400/10 transition-all">
             <Target size={24} />
           </div>
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Metas Bio</span>
        </button>
      </div>

      {/* AI Alert Protocol */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
        <h3 className="font-outfit font-black text-lg flex items-center gap-2">
          <AlertTriangle size={20} className="text-amber-500" /> Bio-Alertas
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-amber-500/5 border border-amber-500/10 rounded-2xl cursor-pointer" onClick={() => window.location.hash = 'longevity'}>
            <Activity size={18} className="text-amber-500" />
            <p className="text-xs text-slate-300">Detectamos rigidez no ombro direito. Sugerimos rotina de "Prevenção".</p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <Droplets size={18} className="text-blue-500" />
            <p className="text-xs text-slate-300">Volume de treino alto esta semana. Beber +500ml de água hoje.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardView;
