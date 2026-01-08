
import React, { useEffect, useState } from 'react';
import { UserStats } from '../types';
import { 
  Zap, BatteryMedium, TrendingUp, Dumbbell, 
  Sparkles, ShieldAlert, Wind, User, 
  Activity, ArrowRight, Trophy, Target, Sword, Calendar
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';
import { getHealthTip } from '../services/gemini';
import { VIBE_30_CHALLENGES } from '../constants';

const PROGRESS_DATA = [
  { day: 'Seg', xp: 400 },
  { day: 'Ter', xp: 450 },
  { day: 'Qua', xp: 420 },
  { day: 'Qui', xp: 600 },
  { day: 'Sex', xp: 750 },
  { day: 'Sab', xp: 820 },
];

const MOMENTUM_DATA = Array.from({ length: 14 }, (_, i) => Math.floor(Math.random() * 10));

const HomeView: React.FC<{ stats: UserStats }> = ({ stats }) => {
  const [tip, setTip] = useState<string>("Calculando biomarcadores...");
  const today = new Date().getDate();
  const currentChallenge = VIBE_30_CHALLENGES.find(c => c.day === today) || VIBE_30_CHALLENGES[0];

  useEffect(() => {
    getHealthTip(stats.goal).then(setTip);
  }, [stats.goal]);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  return (
    <div className="space-y-6 pb-4">
      {/* 1. Monthly Challenge Hero Sync */}
      <section className="bg-gradient-to-br from-lime-400 to-lime-600 rounded-3xl p-6 text-slate-950 shadow-xl shadow-lime-500/20 group cursor-pointer active:scale-95 transition-all" onClick={() => navigate('missions')}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900/60 flex items-center gap-1">
              <Calendar size={12} /> Protocolo Vibe-30 • Dia {today}
            </h4>
            <h3 className="text-2xl font-outfit font-black leading-tight italic">{currentChallenge.title}</h3>
          </div>
          <div className="p-2 bg-slate-950/10 rounded-xl">
            <Zap size={24} className="animate-pulse" />
          </div>
        </div>
        <p className="text-sm font-bold mb-6 line-clamp-2">{currentChallenge.description}</p>
        <div className="flex items-center justify-between bg-slate-950/10 p-4 rounded-2xl border border-slate-950/5">
          <div className="flex items-center gap-2">
            <Trophy size={16} />
            <span className="text-[10px] font-black uppercase">+{currentChallenge.xp} XP Recompensa</span>
          </div>
          <div className="flex items-center gap-1">
             <span className="text-[10px] font-black uppercase">Abrir Mapa</span>
             <ArrowRight size={16} />
          </div>
        </div>
      </section>

      {/* 2. ConsistencyScore Section */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Activity size={14} className="text-lime-400" /> Score de Consistência
            </h3>
            <div className="text-3xl font-outfit font-black text-white">{stats.consistencyScore}%</div>
          </div>
          <div className="text-right">
             <div className="text-[10px] font-black text-lime-400 uppercase tracking-widest">Streak Ativo</div>
             <div className="text-xl font-outfit font-black">{stats.currentStreak} Dias</div>
          </div>
        </div>
        
        {/* Momentum Heatmap */}
        <div className="flex gap-1.5 h-8">
          {MOMENTUM_DATA.map((val, i) => (
            <div 
              key={i} 
              className={`flex-1 rounded-sm ${
                val > 7 ? 'bg-lime-400' : 
                val > 4 ? 'bg-lime-900' : 
                val > 0 ? 'bg-slate-800' : 'bg-slate-950'
              } ${i === MOMENTUM_DATA.length - 1 ? 'animate-pulse' : ''}`}
            />
          ))}
        </div>
        <p className="text-[10px] text-slate-500 font-bold uppercase text-center tracking-widest">Consistência 12% superior à média global</p>
      </section>

      {/* 3. ProgressChart Section */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center px-1">
           <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <TrendingUp size={14} className="text-blue-400" /> Progresso: Bio-XP
           </h3>
           <span className="text-[10px] font-black text-blue-400 bg-blue-400/10 px-2 py-1 rounded">Semanal</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PROGRESS_DATA}>
              <defs>
                <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#84cc16" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#84cc16" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}}
              />
              <Tooltip 
                contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px'}}
                itemStyle={{color: '#84cc16', fontSize: 12, fontWeight: 'bold'}}
              />
              <Area 
                type="monotone" 
                dataKey="xp" 
                stroke="#84cc16" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorXp)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Main Access Grid (Compacto) */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { id: 'training', icon: Dumbbell, color: 'text-lime-400' },
          { id: 'missions', icon: Sword, color: 'text-amber-400' },
          { id: 'mobility', icon: Sparkles, color: 'text-purple-400' },
          { id: 'relax', icon: Wind, color: 'text-indigo-400' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => navigate(item.id)}
            className="bg-slate-900 border border-slate-800 aspect-square rounded-2xl flex items-center justify-center group active:scale-95 transition-all"
          >
            <item.icon size={24} className={`${item.color} group-hover:scale-110 transition-transform`} />
          </button>
        ))}
      </div>

      {/* Bio-Alert AI */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-2">
           <Activity size={14} /> Insight Bio-IA
        </h4>
        <p className="text-slate-300 text-sm font-medium italic">"{tip}"</p>
      </section>
    </div>
  );
};

export default HomeView;
