
import React from 'react';
import { View, UserStats } from '../types';
import { Bell, ChevronLeft } from 'lucide-react';

interface HeaderProps {
  view: View;
  stats: UserStats;
}

const Header: React.FC<HeaderProps> = ({ view, stats }) => {
  const getTitle = () => {
    switch (view) {
      case 'home': return 'Início';
      case 'training': return 'Treino';
      case 'scanner': return 'Vibe Vision';
      case 'mobility': return 'Mobilidade';
      case 'prevention': return 'Prevenção';
      case 'relax': return 'Relaxamento';
      case 'bio-hub': return 'Central Bio-Log';
      case 'profile': return 'Perfil';
      case 'history': return 'Histórico';
      case 'active-workout': return 'Treino Ativo';
      case 'missions': return 'Missões';
      default: return 'VibeFit';
    }
  };

  const isSubView = ['history', 'profile', 'active-workout', 'mobility', 'prevention', 'relax', 'missions'].includes(view);

  const profileImage = stats.avatar_image || `https://api.dicebear.com/7.x/bottts/svg?seed=${stats.avatar_seed}&backgroundColor=0f172a`;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 p-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {isSubView ? (
          <button 
            onClick={() => window.location.hash = 'home'}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-900 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        ) : (
          <div className="w-8 h-8 bg-lime-400 rounded-lg flex items-center justify-center shadow-lg shadow-lime-500/10">
            <span className="text-slate-950 font-black text-xl leading-none">V</span>
          </div>
        )}
        <h1 className="text-xl font-outfit font-bold tracking-tight">{getTitle()}</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-100 transition-colors">
          <Bell size={20} />
        </button>
        <button 
          onClick={() => window.location.hash = 'profile'}
          className="w-9 h-9 rounded-full border border-slate-800 overflow-hidden active:scale-95 transition-transform bg-slate-900 p-0.5"
        >
          <img 
            src={profileImage} 
            alt="Perfil" 
            className="w-full h-full rounded-full object-cover" 
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
