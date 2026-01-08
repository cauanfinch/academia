
import React, { useState, useEffect } from 'react';
import { MOCK_WORKOUTS, MOCK_HISTORY } from '../constants';
import { 
  Layers, PlayCircle, Trophy, ChevronRight, 
  Search, TrendingUp, Zap, Sparkles, 
  BarChart3, Target, Info, Brain, Plus, UserPlus, Users, Settings, Save, X,
  Dumbbell, Lock, ShieldCheck, AlertCircle, KeyRound, Eye, EyeOff
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { analyzePerformance } from '../services/gemini';

const PERFORMANCE_DATA = [
  { week: 'Sem 1', volume: 12400 },
  { week: 'Sem 2', volume: 13100 },
  { week: 'Sem 3', volume: 14200 },
  { week: 'Sem 4', volume: 13800 },
  { week: 'Sem 5', volume: 15600 },
];

const TrainingView: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isCreatingKey, setIsCreatingKey] = useState(false);
  const [passwordAttempt, setPasswordAttempt] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);
  
  const [aiInsight, setAiInsight] = useState("Sincronizando com Bio-IA...");
  const [periodizationPhase, setPeriodizationPhase] = useState('Hipertrofia');
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  useEffect(() => {
    analyzePerformance(MOCK_HISTORY).then(setAiInsight);
  }, []);

  const getSavedKey = () => localStorage.getItem('vibe_gestor_key');

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
      setShowAdminPanel(false);
    } else {
      const savedKey = getSavedKey();
      if (!savedKey) {
        setIsCreatingKey(true);
      } else {
        setIsCreatingKey(false);
      }
      setShowAuthModal(true);
    }
  };

  const handleAuthentication = (e: React.FormEvent) => {
    e.preventDefault();
    const savedKey = getSavedKey();

    if (isCreatingKey) {
      if (passwordAttempt.length < 4) {
        setAuthError(true);
        return;
      }
      if (passwordAttempt !== confirmPassword) {
        setAuthError(true);
        return;
      }
      localStorage.setItem('vibe_gestor_key', passwordAttempt);
      setIsAdmin(true);
      closeAuth();
    } else {
      if (passwordAttempt === savedKey) {
        setIsAdmin(true);
        closeAuth();
      } else {
        setAuthError(true);
        setTimeout(() => setAuthError(false), 2000);
      }
    }
  };

  const closeAuth = () => {
    setShowAuthModal(false);
    setPasswordAttempt('');
    setConfirmPassword('');
    setAuthError(false);
    setIsCreatingKey(false);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Botão de Toggle Admin */}
      <div className="flex justify-end px-2">
        <button 
          onClick={handleAdminToggle}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase transition-all shadow-lg ${
            isAdmin 
              ? 'bg-red-500 text-white shadow-red-500/20' 
              : 'bg-slate-800 text-slate-500 hover:text-slate-300'
          }`}
        >
          {isAdmin ? <ShieldCheck size={12} /> : <Lock size={12} />} 
          {isAdmin ? 'Sair do Modo Gestor' : 'Acesso Gestor'}
        </button>
      </div>

      {/* Periodização Section */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-lime-400">
            <Layers size={18} />
            <h3 className="font-outfit font-black uppercase text-xs tracking-widest">Periodização: {periodizationPhase}</h3>
          </div>
          <select 
            value={periodizationPhase}
            onChange={(e) => setPeriodizationPhase(e.target.value)}
            className="bg-slate-800 border-none text-[10px] font-black text-lime-400 px-2 py-1 rounded cursor-pointer uppercase italic"
          >
            <option>Hipertrofia</option>
            <option>Força Bruta</option>
            <option>Definição</option>
            <option>Deload</option>
          </select>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map(w => (
            <div key={w} className={`h-1.5 rounded-full ${w === 3 ? 'bg-lime-400 shadow-lg shadow-lime-400/20' : w < 3 ? 'bg-lime-900' : 'bg-slate-800'}`} />
          ))}
        </div>
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h4 className="text-xl font-outfit font-black text-white leading-tight italic">Fase de Sobrecarga</h4>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Meta: 16.500kg total/sem</p>
          </div>
          <div className="p-3 bg-lime-400/10 rounded-2xl">
            <TrendingUp size={24} className="text-lime-400" />
          </div>
        </div>
      </section>

      {/* IA Insight Section */}
      <section className="bg-gradient-to-br from-indigo-500/20 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-400">
            <Brain size={20} />
            <h3 className="text-xs font-black uppercase tracking-widest">Ajuste Assistido por IA</h3>
          </div>
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
        </div>
        <div className="bg-slate-950/50 p-4 rounded-2xl border border-indigo-500/10">
          <p className="text-xs text-slate-300 italic font-medium leading-relaxed">
            "Observei que sua velocidade no <span className="text-indigo-400">Agachamento</span> caiu nas últimas 2 reps. Na próxima sessão, mantenha a carga atual mas reduza o descanso em 15s."
          </p>
        </div>
        <button className="w-full py-3 bg-indigo-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
          ACEITAR AJUSTE BIOMÉTRICO
        </button>
      </section>

      {/* Performance Charts */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5">
        <div className="flex justify-between items-center">
          <h3 className="font-outfit font-black text-lg flex items-center gap-2 uppercase italic tracking-tight">
            <BarChart3 size={20} className="text-lime-400" /> Performance IA
          </h3>
          <span className="text-[10px] font-black text-slate-500 bg-slate-800 px-2 py-1 rounded">VIBE-LOG 5.0</span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PERFORMANCE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
              <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
                {PERFORMANCE_DATA.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={index === PERFORMANCE_DATA.length - 1 ? '#84cc16' : '#1e293b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800/50">
          <div className="flex gap-3 items-start">
            <Sparkles size={16} className="text-lime-400 shrink-0 mt-1" />
            <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{aiInsight}</p>
          </div>
        </div>
      </section>

      {/* Workout List */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-outfit font-black text-xl uppercase italic tracking-tighter">Treinos Disponíveis</h3>
          {isAdmin && (
            <button 
              onClick={() => setShowAdminPanel(true)}
              className="p-2 bg-lime-400 text-slate-950 rounded-xl hover:scale-105 transition-all shadow-lg animate-in fade-in zoom-in"
            >
              <UserPlus size={20} />
            </button>
          )}
        </div>
        <div className="space-y-4">
          {MOCK_WORKOUTS.map((workout) => (
            <div 
              key={workout.id}
              onClick={() => window.location.hash = 'active-workout'}
              className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 transition-all hover:border-lime-400/30 cursor-pointer active:scale-[0.98]"
            >
              <div className="aspect-[21/9] overflow-hidden relative">
                <img src={workout.image} alt={workout.name} className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-5">
                   <h4 className="text-xl font-outfit font-black text-white group-hover:text-lime-400 transition-colors uppercase italic">{workout.name}</h4>
                   <div className="flex items-center gap-3 text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">
                     <span className="flex items-center gap-1"><Dumbbell size={10} /> {workout.exercises.length} Exer.</span>
                     <span className="flex items-center gap-1"><Trophy size={10} /> {workout.level}</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL: Autenticação Dinâmica */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl p-8 flex items-center justify-center animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-[40px] p-8 space-y-8 shadow-2xl relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent ${isCreatingKey ? 'via-blue-400' : 'via-lime-400'} to-transparent opacity-20`} />
            
            <div className="text-center space-y-4">
              <div className={`w-20 h-20 bg-slate-950 border border-slate-800 rounded-3xl flex items-center justify-center mx-auto ${isCreatingKey ? 'text-blue-400' : 'text-lime-400'} shadow-inner`}>
                {isCreatingKey ? <KeyRound size={32} /> : <Lock size={32} />}
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-outfit font-black text-white uppercase italic tracking-tighter">
                  {isCreatingKey ? 'Criar Chave Mestra' : 'Área Restrita'}
                </h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  {isCreatingKey ? 'Defina sua senha de gestor (mín. 4 caracteres)' : 'Insira sua chave de acesso pessoal'}
                </p>
              </div>
            </div>

            <form onSubmit={handleAuthentication} className="space-y-4">
              <div className="space-y-3">
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    autoFocus
                    placeholder={isCreatingKey ? "Nova Senha" : "••••••••"}
                    value={passwordAttempt}
                    onChange={(e) => setPasswordAttempt(e.target.value)}
                    className={`w-full bg-slate-950 border-2 rounded-2xl p-4 text-center text-xl font-black tracking-widest text-white transition-all outline-none ${
                      authError ? 'border-red-500 animate-shake' : 'border-slate-800 focus:border-blue-400'
                    }`}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {isCreatingKey && (
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Confirme a Senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full bg-slate-950 border-2 rounded-2xl p-4 text-center text-xl font-black tracking-widest text-white transition-all outline-none ${
                      authError && passwordAttempt !== confirmPassword ? 'border-red-500 animate-shake' : 'border-slate-800 focus:border-blue-400'
                    }`}
                  />
                )}

                {authError && (
                  <p className="text-[9px] text-red-500 font-black uppercase text-center flex items-center justify-center gap-2 bg-red-500/10 py-2 rounded-lg">
                    <AlertCircle size={12} /> 
                    {isCreatingKey ? 'As senhas não conferem ou são curtas' : 'Chave de acesso incorreta'}
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={closeAuth}
                  className="flex-1 py-4 bg-slate-800 text-slate-400 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className={`flex-1 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl transition-all active:scale-95 ${
                    isCreatingKey ? 'bg-blue-500 text-white shadow-blue-500/20' : 'bg-lime-400 text-slate-950 shadow-lime-500/20'
                  }`}
                >
                  {isCreatingKey ? 'Criar Chave' : 'Desbloquear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Painel do Gestor */}
      {showAdminPanel && (
        <div className="fixed inset-0 z-[60] bg-slate-950/95 backdrop-blur-lg p-6 flex flex-col justify-center animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black font-outfit uppercase italic text-lime-400">Painel do Gestor</h3>
            <button onClick={() => setShowAdminPanel(false)} className="p-2 text-slate-500"><X /></button>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-4">
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-slate-500 uppercase">Selecionar Aluno (ID)</label>
                 <input type="text" placeholder="Ex: athlete_99" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white font-bold" />
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-slate-500 uppercase">Nome do Novo Treino</label>
                 <input type="text" placeholder="Ex: Projeto Casamento 30 Dias" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white font-bold" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-500 uppercase">Foco Muscular</label>
                   <select className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white font-bold appearance-none">
                     <option>Full Body</option>
                     <option>Push/Pull</option>
                     <option>Lower Body</option>
                   </select>
                 </div>
                 <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-500 uppercase">Dificuldade</label>
                   <select className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white font-bold appearance-none">
                     <option>Iniciante</option>
                     <option>Avançado</option>
                   </select>
                 </div>
               </div>
            </div>
            <button className="w-full py-5 bg-lime-400 text-slate-950 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl flex items-center justify-center gap-2">
              <Save size={18} /> Publicar Treino Individual
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainingView;
