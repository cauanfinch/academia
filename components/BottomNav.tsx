
import React from 'react';
import { View } from '../types';
import { Home, Dumbbell, Camera, Zap, User } from 'lucide-react';

interface BottomNavProps {
  currentView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const isBioActive = ['bio-hub', 'mobility', 'prevention', 'relax'].includes(currentView);

  // Fix: Replaced 'Perfil' with 'User' as 'Perfil' was not defined
  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'training', icon: Dumbbell, label: 'Treino' },
    { id: 'scanner', icon: Camera, label: 'Vision', special: true },
    { id: 'mobility', icon: Zap, label: 'Bio-Log' }, 
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  // Re-mapping for translation consistency
  const translatedItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'training', icon: Dumbbell, label: 'Treino' },
    { id: 'scanner', icon: Camera, label: 'Vision', special: true },
    { id: 'mobility', icon: Zap, label: 'Bio-Log' }, 
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-xl border-t border-slate-800/50 p-2 pb-8">
      <div className="max-w-lg mx-auto flex justify-around items-center">
        {translatedItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === 'mobility' ? isBioActive : currentView === item.id;
          
          if (item.special) {
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id as View)}
                className={`relative -top-6 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all ${
                  isActive ? 'bg-white text-slate-950 scale-110' : 'bg-lime-400 text-slate-950 shadow-lime-500/20'
                }`}
              >
                <Icon size={28} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? 'text-lime-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
