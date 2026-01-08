
import React, { useState } from 'react';
import { 
  Play, Timer, Sparkles, Wind, Moon, 
  ShieldAlert, HeartPulse, Brain, Zap, Scale 
} from 'lucide-react';

const LongevityView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recovery' | 'prevent' | 'relax'>('recovery');

  const recoveryItems = [
    { name: 'Higiene do Sono', icon: Moon, desc: 'Protocolo de 15min pré-sono' },
    { name: 'Ritmo Circadiano', icon: Timer, desc: 'Ajuste de luz e horários' },
    { name: 'Respiração Box', icon: Wind, desc: 'Redução de Cortisol em 2min' },
  ];

  return (
    <div className="space-y-6 pb-6">
      <header className="space-y-1">
         <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Bio-Log Center</h2>
         <p className="text-slate-500 text-sm">Otimização biológica e prevenção de danos.</p>
      </header>

      {/* Mode Switcher */}
      <div className="flex gap-2 p-1 bg-slate-900 rounded-2xl">
        {(['recovery', 'prevent', 'relax'] as const).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-[10px] font-black uppercase rounded-xl transition-all ${
              activeTab === tab ? 'bg-slate-800 text-lime-400 shadow-lg' : 'text-slate-500'
            }`}
          >
            {tab === 'recovery' ? 'Recuperação' : tab === 'prevent' ? 'Prevenção' : 'Relax'}
          </button>
        ))}
      </div>

      {activeTab === 'recovery' && (
        <div className="space-y-6 animate-in fade-in duration-500">
           {/* Fatigue Scale Check-in */}
           <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="font-outfit font-bold text-lg flex items-center gap-2">
                <Scale size={20} className="text-blue-400" /> Escala de Fadiga
              </h3>
              <p className="text-xs text-slate-400">Como você se sente fisicamente agora?</p>
              <div className="flex justify-between gap-2">
                {[1, 2, 3, 4, 5].map(v => (
                  <button key={v} className="flex-1 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-slate-500 hover:border-lime-400 hover:text-lime-400 transition-all">
                    {v}
                  </button>
                ))}
              </div>
           </section>

           <div className="grid grid-cols-1 gap-4">
              {recoveryItems.map(item => (
                <div key={item.name} className="p-5 bg-slate-900 border border-slate-800 rounded-3xl flex items-center gap-4 group cursor-pointer hover:border-slate-600 transition-all">
                   <div className="p-3 bg-slate-800 rounded-2xl text-lime-400 group-hover:bg-lime-400 group-hover:text-slate-950 transition-all">
                     <item.icon size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-100">{item.name}</h4>
                     <p className="text-xs text-slate-500">{item.desc}</p>
                   </div>
                   <Play size={16} className="ml-auto text-slate-700" />
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'relax' && (
        <div className="space-y-4 animate-in slide-in-from-right-4 duration-500">
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4">
            <div className="w-20 h-20 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto border-4 border-blue-500/20">
               <Brain size={40} />
            </div>
            <h3 className="font-outfit font-black text-xl">Sons Binaurais para Foco</h3>
            <p className="text-sm text-slate-400">Ondas Alfa para entrar no estado de Flow pós-treino.</p>
            <button className="w-full py-4 bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs">INICIAR SESSÃO</button>
          </section>
        </div>
      )}

      {/* Bio-Score Indicator */}
      <section className="bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/20 rounded-3xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-outfit font-black text-white italic">Vibe-Longevidade</h3>
          <Zap size={20} className="text-indigo-400" />
        </div>
        <div className="flex items-end gap-2">
           <span className="text-4xl font-black font-outfit text-indigo-400">82%</span>
           <span className="text-[10px] font-bold text-slate-500 uppercase pb-1 tracking-widest">Proteção Sistêmica</span>
        </div>
      </section>
    </div>
  );
};

export default LongevityView;
