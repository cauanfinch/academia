
import React from 'react';
import { Play, Timer, Sparkles, Wind } from 'lucide-react';

const StretchingView: React.FC = () => {
  const categories = [
    { name: 'Pós-Treino', icon: Wind, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { name: 'Mobilidade', icon: Sparkles, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { name: 'Prevenção', icon: Timer, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  const sessions = [
    { title: 'Flow de Quadril', time: '12 min', level: 'Iniciante', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80' },
    { title: 'Abertura de Ombros', time: '8 min', level: 'Intermediário', image: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?w=800&q=80' },
    { title: 'Descompressão Coluna', time: '15 min', level: 'Iniciante', image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=800&q=80' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button key={cat.name} className={`${cat.bg} rounded-2xl p-4 flex flex-col items-center gap-2 border border-white/5`}>
              <Icon className={cat.color} size={24} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">{cat.name}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <h3 className="font-outfit font-bold text-xl">Sessões Guiadas</h3>
        {sessions.map((session, i) => (
          <div key={i} className="flex gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-3 items-center group active:scale-[0.98] transition-all">
            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
              <img src={session.image} alt={session.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-slate-100">{session.title}</h4>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Timer size={12} /> {session.time}</span>
                <span>•</span>
                <span>{session.level}</span>
              </div>
            </div>
            <button className="w-10 h-10 bg-slate-800 text-lime-400 rounded-full flex items-center justify-center group-hover:bg-lime-400 group-hover:text-slate-950 transition-colors">
              <Play size={18} fill="currentColor" />
            </button>
          </div>
        ))}
      </div>

      {/* Benefits Card */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 p-6 rounded-3xl space-y-4">
        <h4 className="font-outfit font-bold text-lime-400 italic">POR QUE ALONGAR?</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-white font-bold text-sm">Recuperação</div>
            <p className="text-[10px] text-slate-400">Acelera a remoção de ácido lático.</p>
          </div>
          <div className="space-y-1">
            <div className="text-white font-bold text-sm">Amplitude</div>
            <p className="text-[10px] text-slate-400">Melhora a execução dos exercícios.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StretchingView;
