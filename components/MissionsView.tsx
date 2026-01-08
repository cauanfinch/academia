
import React, { useState, useEffect } from 'react';
import { 
  Trophy, Zap, Target, Flame, Shield, ShieldAlert,
  ChevronRight, Star, Clock, Lock, 
  CheckCircle2, Circle, Sword, Crown,
  ArrowUpRight, Sparkles, Sun, Droplets,
  Moon, Ghost, BatteryMedium, Timer, Calendar,
  ChevronDown, ChevronUp,
  Info
} from 'lucide-react';
import { VIBE_30_CHALLENGES, SPECIAL_MISSIONS } from '../constants';
import { Mission } from '../types';

const MissionsView: React.FC = () => {
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [specialMissions, setSpecialMissions] = useState<Mission[]>(SPECIAL_MISSIONS);
  const [activeTab, setActiveTab] = useState<'calendar' | 'quests'>('calendar');
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  
  const today = new Date().getDate();
  const currentMonth = new Date().getMonth();
  const currentMonthName = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(new Date());

  // Carregar e verificar reset mensal automático
  useEffect(() => {
    const saved = localStorage.getItem('vibe_30_progress');
    if (saved) {
      const { month, days, specialMissionsSaved } = JSON.parse(saved);
      
      // RESET NO DIA 1 DO MÊS:
      // Se o mês atual for diferente do salvo, limpamos o progresso.
      if (month !== currentMonth) {
        const resetState = { 
          month: currentMonth, 
          days: [], 
          specialMissionsSaved: SPECIAL_MISSIONS // Reinicia com as constantes
        };
        localStorage.setItem('vibe_30_progress', JSON.stringify(resetState));
        setCompletedDays([]);
        setSpecialMissions(SPECIAL_MISSIONS);
      } else {
        setCompletedDays(days || []);
        if (specialMissionsSaved) {
          // Merge para manter novas missões adicionadas no código
          const merged = SPECIAL_MISSIONS.map(m => {
            const savedItem = specialMissionsSaved.find((s: Mission) => s.id === m.id);
            return savedItem ? savedItem : m;
          });
          setSpecialMissions(merged);
        }
      }
    } else {
      saveToStorage([], SPECIAL_MISSIONS);
    }
  }, [currentMonth]);

  const saveToStorage = (days: number[], specials: Mission[]) => {
    localStorage.setItem('vibe_30_progress', JSON.stringify({ 
      month: currentMonth, 
      days,
      specialMissionsSaved: specials
    }));
  };

  const toggleDay = (day: number) => {
    if (day > today) return;
    let newCompleted;
    if (completedDays.includes(day)) {
      newCompleted = completedDays.filter(d => d !== day);
    } else {
      newCompleted = [...completedDays, day];
      playSuccessSound();
    }
    setCompletedDays(newCompleted);
    saveToStorage(newCompleted, specialMissions);
  };

  const toggleSpecialMission = (id: string) => {
    const newSpecials = specialMissions.map(m => {
      if (m.id === id) {
        const newProgress = m.progress + 1 >= m.target ? m.target : m.progress + 1;
        const isCompleted = newProgress === m.target;
        if (isCompleted && !m.completed) playSuccessSound();
        return { ...m, progress: newProgress, completed: isCompleted };
      }
      return m;
    });
    setSpecialMissions(newSpecials);
    saveToStorage(completedDays, newSpecials);
  };

  const playSuccessSound = () => {
    try {
      const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-10.mp3');
      audio.volume = 0.1;
      audio.play();
    } catch(e) {}
  };

  const currentChallenge = VIBE_30_CHALLENGES.find(c => c.day === today) || VIBE_30_CHALLENGES[0];

  // Filtro para os desafios diários (Protocolos) no Quest Board
  const dailyMissions = specialMissions.filter(m => m.id.startsWith('daily_proto_'));
  const dailyCompletedCount = dailyMissions.filter(m => m.completed).length;

  // Outras missões (Epic/Legendary/Bio)
  const masterQuests = specialMissions.filter(m => !m.id.startsWith('daily_proto_'));

  return (
    <div className="space-y-8 pb-32 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="space-y-3 relative">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-lime-400 text-slate-950 rounded-2xl shadow-[0_0_20px_rgba(163,230,53,0.4)] rotate-3">
            <Sword size={28} />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-4xl font-outfit font-black uppercase italic tracking-tighter text-white">Arena Vibe</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Protocolo {currentMonthName}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Summary Panel - UNIFICADO */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-[32px] space-y-4 shadow-2xl">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
              <Calendar size={10} className="text-lime-400" /> Calendário
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-outfit font-black text-lime-400">{completedDays.length}</span>
              <span className="text-xs font-bold text-slate-600">/ 30</span>
            </div>
          </div>
          <div className="space-y-1 text-right">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center justify-end gap-1">
              <Zap size={10} className="text-amber-400" /> Protocolos
            </div>
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-3xl font-outfit font-black text-amber-400">{dailyCompletedCount}</span>
              <span className="text-xs font-bold text-slate-600">/ 30</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <span>Progresso Mensal Total</span>
            <span>{Math.floor(((completedDays.length + dailyCompletedCount) / 60) * 100)}%</span>
          </div>
          <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-lime-400 to-amber-400 rounded-full shadow-[0_0_15px_rgba(163,230,53,0.3)] transition-all duration-1000"
              style={{ width: `${((completedDays.length + dailyCompletedCount) / 60) * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* Tab Switcher */}
      <div className="flex gap-2 p-1.5 bg-slate-900/50 border border-slate-800 rounded-2xl">
        <button 
          onClick={() => setActiveTab('calendar')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase rounded-xl transition-all ${
            activeTab === 'calendar' ? 'bg-slate-800 text-lime-400 shadow-lg' : 'text-slate-500'
          }`}
        >
          <Calendar size={14} /> Ciclo Mensal
        </button>
        <button 
          onClick={() => setActiveTab('quests')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase rounded-xl transition-all ${
            activeTab === 'quests' ? 'bg-slate-800 text-amber-400 shadow-lg' : 'text-slate-500'
          }`}
        >
          <Trophy size={14} /> Quest Board
        </button>
      </div>

      {activeTab === 'calendar' ? (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Spotlight do Dia */}
          <section 
            onClick={() => toggleDay(today)}
            className={`relative p-8 rounded-[40px] border-2 transition-all active:scale-95 cursor-pointer overflow-hidden group ${
              completedDays.includes(today) 
                ? 'bg-slate-950 border-lime-400/50' 
                : 'bg-gradient-to-br from-lime-400 to-lime-600 border-lime-300 shadow-xl shadow-lime-500/20'
            }`}
          >
            <div className="relative z-10 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${completedDays.includes(today) ? 'text-lime-400' : 'text-slate-900/60'}`}>
                    Desafio de Hoje • Dia {today}
                  </span>
                  <h3 className={`text-3xl font-outfit font-black italic tracking-tighter ${completedDays.includes(today) ? 'text-white' : 'text-slate-950'}`}>
                    {currentChallenge.title}
                  </h3>
                </div>
                {completedDays.includes(today) ? (
                   <CheckCircle2 size={32} className="text-lime-400" />
                ) : (
                   <Zap size={32} className="text-slate-950 animate-pulse" />
                )}
              </div>
              <p className={`text-sm font-bold leading-relaxed ${completedDays.includes(today) ? 'text-slate-400' : 'text-slate-900/80'}`}>
                {currentChallenge.description}
              </p>
            </div>
          </section>

          {/* Grid de Dias */}
          <div className="grid grid-cols-5 gap-3">
            {VIBE_30_CHALLENGES.map((challenge) => {
              const isCompleted = completedDays.includes(challenge.day);
              const isToday = challenge.day === today;
              const isFuture = challenge.day > today;

              return (
                <div 
                  key={challenge.day}
                  onClick={() => !isFuture && toggleDay(challenge.day)}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center border-2 transition-all relative overflow-hidden group cursor-pointer ${
                    isCompleted 
                      ? 'bg-lime-400 border-lime-400 text-slate-950' 
                      : isToday
                      ? 'bg-slate-900 border-lime-400 animate-pulse text-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.3)]'
                      : isFuture
                      ? 'bg-slate-950 border-slate-900 text-slate-800'
                      : 'bg-slate-900 border-slate-800 text-slate-600 hover:border-slate-700'
                  }`}
                >
                  <span className="text-lg font-outfit font-black italic">{challenge.day}</span>
                  {isCompleted && <CheckCircle2 size={12} className="absolute top-1 right-1" />}
                  {isFuture && <Lock size={10} className="absolute bottom-2 opacity-50" />}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Quest Board Tab */
        <div className="space-y-10 animate-in fade-in duration-500">
          {/* Seção 1: Protocolos Diários (Contador 0/30) */}
          <section className="space-y-4">
             <div className="flex justify-between items-end px-1">
                <div className="space-y-1">
                   <h3 className="text-xl font-outfit font-black uppercase italic text-white flex items-center gap-2">
                     <Target size={20} className="text-amber-400" /> Protocolo Bio-Daily
                   </h3>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Reseta dia 1º de cada mês</p>
                </div>
                <div className="text-right">
                   <div className="text-2xl font-outfit font-black text-amber-400">{dailyCompletedCount}/30</div>
                   <div className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">Desafios Ativos</div>
                </div>
             </div>

             <div className="space-y-4">
                {dailyMissions.map((m) => (
                  <div 
                    key={m.id}
                    onClick={() => !m.completed && toggleSpecialMission(m.id)}
                    className={`p-5 rounded-[28px] border-2 transition-all flex items-center gap-4 ${
                      m.completed 
                        ? 'bg-slate-950 border-slate-900 opacity-50 grayscale' 
                        : 'bg-slate-900 border-slate-800 active:scale-[0.98] cursor-pointer'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${m.completed ? 'bg-slate-800 text-slate-600' : 'bg-amber-400/10 text-amber-400'}`}>
                      {m.completed ? <CheckCircle2 size={24} /> : <Zap size={24} />}
                    </div>
                    <div className="flex-1 space-y-0.5">
                       <h4 className="text-sm font-black uppercase tracking-tight text-white">{m.title}</h4>
                       <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{m.description}</p>
                    </div>
                    {!m.completed && <ArrowUpRight size={16} className="text-slate-700" />}
                  </div>
                ))}
             </div>
          </section>

          {/* Seção 2: Quests Mestras (Epic/Legendary) */}
          <section className="space-y-4">
             <h3 className="text-xl font-outfit font-black uppercase italic text-white px-1 flex items-center gap-2">
               <Trophy size={20} className="text-purple-400" /> Master Quests
             </h3>
             <div className="grid grid-cols-1 gap-4">
                {masterQuests.map((m) => (
                  <div 
                    key={m.id}
                    onClick={() => !m.completed && toggleSpecialMission(m.id)}
                    className={`relative p-6 rounded-[35px] border-2 transition-all overflow-hidden ${
                      m.completed 
                        ? 'bg-slate-950 border-slate-900 opacity-40 grayscale' 
                        : m.type === 'legendary'
                          ? 'bg-slate-900 border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.1)]'
                          : m.type === 'epic'
                          ? 'bg-slate-900 border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.1)]'
                          : 'bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                          m.completed ? 'bg-slate-800 text-slate-600' : 
                          m.type === 'legendary' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' :
                          m.type === 'epic' ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' :
                          'bg-lime-400 text-slate-950'
                        }`}>
                          {m.iconType === 'flame' && <Flame size={26} />}
                          {m.iconType === 'bolt' && <Zap size={26} />}
                          {m.iconType === 'shield' && <Shield size={26} />}
                        </div>
                        <div className="space-y-1">
                           <div className="flex items-center gap-2">
                             <span className={`text-[8px] font-black px-2 py-0.5 rounded-full border ${
                               m.difficulty === 'INSANE' ? 'border-red-500 text-red-500 bg-red-500/10' :
                               'border-lime-400 text-lime-400 bg-lime-400/10'
                             }`}>
                               {m.difficulty}
                             </span>
                             <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{m.type}</span>
                           </div>
                           <h4 className="text-xl font-outfit font-black text-white uppercase italic tracking-tighter leading-none">{m.title}</h4>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-white font-outfit">+{m.xp}</div>
                        <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Bio-XP</div>
                      </div>
                    </div>
                    
                    <p className="text-xs text-slate-400 font-medium leading-relaxed mb-6">{m.description}</p>
                    
                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase text-slate-500 tracking-widest">
                         <span>Status da Quest</span>
                         <span>{m.progress} / {m.target}</span>
                       </div>
                       <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                         <div 
                           className={`h-full transition-all duration-1000 ease-out ${
                             m.type === 'legendary' ? 'bg-amber-500' : 
                             m.type === 'epic' ? 'bg-purple-500' : 'bg-lime-400'
                           }`}
                           style={{ width: `${(m.progress / m.target) * 100}%` }}
                         />
                       </div>
                    </div>
                    {m.completed && (
                      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
                        <CheckCircle2 size={48} className="text-lime-400 drop-shadow-lg" />
                      </div>
                    )}
                  </div>
                ))}
             </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default MissionsView;
