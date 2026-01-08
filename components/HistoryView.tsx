
import React from 'react';
import { MOCK_HISTORY } from '../constants';
import { HistoryEntry } from '../types';
import { Calendar, Clock, Flame, ChevronRight, Dumbbell, Home, Sparkles } from 'lucide-react';

const HistoryView: React.FC = () => {
  const getCategoryIcon = (category: HistoryEntry['category']) => {
    switch (category) {
      case 'gym': return <Dumbbell size={16} className="text-lime-400" />;
      case 'home': return <Home size={16} className="text-blue-400" />;
      case 'mobility': return <Sparkles size={16} className="text-purple-400" />;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(date);
  };

  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(date);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-outfit font-bold text-xl">Seu Histórico</h3>
          <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Últimos 30 dias</div>
        </div>

        <div className="space-y-3">
          {MOCK_HISTORY.map((entry) => (
            <div 
              key={entry.id} 
              className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-800/50 rounded-2xl hover:bg-slate-800/50 transition-colors group cursor-pointer"
            >
              <div className="flex flex-col items-center justify-center min-w-[56px] h-14 bg-slate-800 rounded-xl border border-slate-700/50 group-hover:border-lime-500/30">
                <span className="text-lg font-outfit font-black leading-none text-slate-100">{formatDate(entry.date).split(' ')[0]}</span>
                <span className="text-[10px] font-bold uppercase text-slate-500">{formatDate(entry.date).split(' ')[1]}</span>
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="p-1 bg-slate-800 rounded-md">
                    {getCategoryIcon(entry.category)}
                  </span>
                  <h4 className="font-bold text-sm text-slate-200 line-clamp-1">{entry.workoutName}</h4>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1"><Clock size={10} /> {entry.duration}</span>
                  <span className="flex items-center gap-1"><Flame size={10} /> {entry.caloriesBurned} kcal</span>
                </div>
              </div>

              <ChevronRight size={18} className="text-slate-600 group-hover:text-lime-400 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stat Card */}
      <section className="bg-gradient-to-br from-lime-400/10 to-transparent border border-lime-400/20 p-6 rounded-3xl">
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400 mb-4">Resumo da Semana</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-2xl font-outfit font-black text-white">4h 12m</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Tempo Total</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-outfit font-black text-white">1.840</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Kcal Queimadas</div>
          </div>
        </div>
      </section>

      <button className="w-full py-4 bg-slate-100 text-slate-950 font-black rounded-2xl uppercase tracking-widest text-xs hover:bg-white active:scale-[0.98] transition-all">
        EXPORTAR RELATÓRIO PDF
      </button>
    </div>
  );
};

export default HistoryView;
