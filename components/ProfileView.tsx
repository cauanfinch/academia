
import React, { useState, useRef, useEffect } from 'react';
import { UserStats } from '../types';
import { 
  Scale, Award, Download, ShieldCheck, ChevronRight, 
  Zap, Settings as SettingsIcon, Bell, Shield, 
  LogOut, Globe, User, Star, Lock, Dumbbell, Hash,
  Save, X, Target, Ruler, Calendar, Fingerprint, ImagePlus, Trash2,
  MapPin, ToggleLeft, ToggleRight, FileText, BarChart3, TrendingUp, KeyRound, AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';

type ActiveSubView = 'default' | 'edit-bio' | 'notifications' | 'privacy' | 'preferences' | 'region' | 'export' | 'achievements';

const ProfileView: React.FC<{ stats: UserStats, updateStats: (s: UserStats) => void }> = ({ stats, updateStats }) => {
  const [activeSubView, setActiveSubView] = useState<ActiveSubView>('default');

  const renderContent = () => {
    switch (activeSubView) {
      case 'edit-bio': 
        return <EditProfileForm stats={stats} updateStats={updateStats} onExit={() => setActiveSubView('default')} />;
      case 'notifications':
        return <NotificationSettings stats={stats} updateStats={updateStats} onExit={() => setActiveSubView('default')} />;
      case 'privacy':
        return <PrivacySecurity onExit={() => setActiveSubView('default')} />;
      case 'preferences':
        return <AppPreferences stats={stats} updateStats={updateStats} onExit={() => setActiveSubView('default')} />;
      case 'region':
        return <RegionSpecialty stats={stats} updateStats={updateStats} onExit={() => setActiveSubView('default')} />;
      case 'export':
        return <ExportRelatorio stats={stats} onExit={() => setActiveSubView('default')} />;
      case 'achievements':
        return <AchievementsJourney stats={stats} onExit={() => setActiveSubView('default')} />;
      default:
        return (
          <div className="space-y-8 pb-10 animate-in fade-in duration-300">
            <EvolutionAvatar stats={stats} />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Dumbbell size={40} />
                 </div>
                 <div className="text-2xl font-black font-outfit text-white">{stats.workouts_completed}</div>
                 <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Treinos Concluídos</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Zap size={40} />
                 </div>
                 <div className="text-2xl font-black font-outfit text-white">{stats.xp}</div>
                 <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bio-XP Total</div>
              </div>
            </div>

            <AchievementsPreview stats={stats} onDetail={() => setActiveSubView('achievements')} />
            
            <SettingsSection 
              onNavigate={(view) => setActiveSubView(view as ActiveSubView)} 
            />

            <div className="px-2">
              <button className="w-full flex items-center justify-center gap-2 py-4 text-red-400 font-black text-xs uppercase tracking-[0.3em] border border-red-400/20 rounded-2xl bg-red-400/5 active:scale-95 transition-all">
                <LogOut size={16} /> Encerrar Sessão
              </button>
            </div>
          </div>
        );
    }
  };

  return renderContent();
};

// --- SUB-COMPONENTES ---

const EditProfileForm: React.FC<{ stats: UserStats, updateStats: (s: UserStats) => void, onExit: () => void }> = ({ stats, updateStats, onExit }) => {
  const [form, setForm] = useState({ ...stats });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateStats(form);
    onExit();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, avatar_image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Editar Bio-Perfil</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full border-4 border-slate-800 overflow-hidden bg-slate-950">
              <img 
                src={form.avatar_image || `https://api.dicebear.com/7.x/bottts/svg?seed=${form.avatar_seed}&backgroundColor=0f172a`} 
                className="w-full h-full object-cover"
                alt="Avatar"
              />
            </div>
            <button onClick={() => fileInputRef.current?.click()} className="absolute -bottom-1 -right-1 p-2 bg-lime-400 text-slate-950 rounded-full shadow-lg">
              <ImagePlus size={16} />
            </button>
          </div>
          <div className="flex-1 space-y-2">
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            <button onClick={() => fileInputRef.current?.click()} className="w-full py-2 bg-slate-800 text-slate-300 rounded-xl text-[10px] font-black uppercase">Mudar Foto</button>
            {form.avatar_image && <button onClick={() => setForm({...form, avatar_image: undefined})} className="w-full py-2 text-red-500 text-[10px] font-black uppercase">Remover</button>}
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nome Completo</label>
            <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-bold" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Bio-ID</label>
            <input type="text" value={form.user_id} onChange={(e) => setForm({...form, user_id: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-mono" />
          </div>
        </div>
      </section>

      <button onClick={handleSave} className="w-full py-5 bg-lime-400 text-slate-950 rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl shadow-lime-500/20">Salvar Alterações</button>
    </div>
  );
};

const NotificationSettings: React.FC<{ stats: UserStats, updateStats: (s: UserStats) => void, onExit: () => void }> = ({ stats, updateStats, onExit }) => {
  const [notif, setNotif] = useState({ enabled: stats.notifications_enabled, reminders: stats.workout_reminders });
  
  const handleSave = () => {
    updateStats({ ...stats, notifications_enabled: notif.enabled, workout_reminders: notif.reminders });
    onExit();
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Notificações</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden divide-y divide-slate-800/50">
        <div className="flex items-center justify-between p-6">
          <div className="space-y-1">
            <h4 className="font-bold text-white">Alertas do Sistema</h4>
            <p className="text-xs text-slate-500 font-medium">Alertas de Bio-Sinc e conquistas.</p>
          </div>
          <button onClick={() => setNotif({...notif, enabled: !notif.enabled})}>
            {notif.enabled ? <ToggleRight className="text-lime-400" size={32} /> : <ToggleLeft className="text-slate-700" size={32} />}
          </button>
        </div>
        <div className="flex items-center justify-between p-6">
          <div className="space-y-1">
            <h4 className="font-bold text-white">Lembretes de Treino</h4>
            <p className="text-xs text-slate-500 font-medium">Notificar 15min antes do horário base.</p>
          </div>
          <button onClick={() => setNotif({...notif, reminders: !notif.reminders})}>
            {notif.reminders ? <ToggleRight className="text-lime-400" size={32} /> : <ToggleLeft className="text-slate-700" size={32} />}
          </button>
        </div>
      </section>
      <button onClick={handleSave} className="w-full py-5 bg-lime-400 text-slate-950 rounded-3xl font-black uppercase tracking-widest text-xs">Salvar Preferências</button>
    </div>
  );
};

const PrivacySecurity: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [showKeyReset, setShowKeyReset] = useState(false);
  const [hasKey, setHasKey] = useState(!!localStorage.getItem('vibe_gestor_key'));

  const handleKeyReset = () => {
    if (confirm("Isso removerá sua chave de gestor atual. Você precisará criar uma nova no próximo acesso. Confirmar?")) {
      localStorage.removeItem('vibe_gestor_key');
      setHasKey(false);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Privacidade</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
        <div className="space-y-4">
          <h3 className="font-bold text-lime-400 uppercase tracking-widest text-xs flex items-center gap-2">
            <KeyRound size={16} /> Chave Mestra de Gestor
          </h3>
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-slate-500 uppercase">Status do Acesso</span>
              <p className="text-xs font-bold text-white">{hasKey ? 'Configurada' : 'Não Definida'}</p>
            </div>
            {hasKey ? (
              <button onClick={handleKeyReset} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                <Trash2 size={18} />
              </button>
            ) : (
              <div className="text-slate-700"><KeyRound size={20} /></div>
            )}
          </div>
          <p className="text-[9px] text-slate-500 font-medium leading-relaxed italic">
            A chave mestra protege o Modo Gestor (periodização e treinos avançados).
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="font-bold text-lime-400 uppercase tracking-widest text-xs flex items-center gap-2"><Shield size={16} /> Termos VibeFit</h3>
          <div className="text-xs text-slate-400 leading-relaxed space-y-4 font-medium">
            <p>A VibeFit utiliza criptografia local para proteger seus dados biométricos e chaves de acesso.</p>
            <p>1. Dados: Peso e altura são usados apenas para cálculos de volume de carga via IA.</p>
            <p>2. Chaves: Suas senhas de gestor nunca saem do seu dispositivo.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const AppPreferences: React.FC<{ stats: UserStats, updateStats: (s: UserStats) => void, onExit: () => void }> = ({ stats, updateStats, onExit }) => {
  const [pref, setPref] = useState({ level: stats.training_level, base: stats.training_base, lang: stats.language });

  const handleSave = () => {
    updateStats({ ...stats, training_level: pref.level, training_base: pref.base, language: pref.lang });
    onExit();
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Preferências</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nível de Treino</label>
          <select value={pref.level} onChange={(e) => setPref({...pref, level: e.target.value as any})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-bold appearance-none">
            <option value="iniciante">Modo Iniciante</option>
            <option value="avancado">Modo Avançado</option>
            <option value="profissional">Modo Profissional</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Base de Treino</label>
          <select value={pref.base} onChange={(e) => setPref({...pref, base: e.target.value as any})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-bold appearance-none">
            <option value="academia">Foco Academia</option>
            <option value="casa">Foco em Casa</option>
            <option value="hibrido">Modelo Híbrido</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Idioma Principal</label>
          <select value={pref.lang} onChange={(e) => setPref({...pref, lang: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-bold appearance-none">
            <option>Português (BR)</option>
            <option>English (US)</option>
            <option>Español</option>
          </select>
        </div>
      </section>
      <button onClick={handleSave} className="w-full py-5 bg-lime-400 text-slate-950 rounded-3xl font-black uppercase tracking-widest text-xs">Atualizar App</button>
    </div>
  );
};

const RegionSpecialty: React.FC<{ stats: UserStats, updateStats: (s: UserStats) => void, onExit: () => void }> = ({ stats, updateStats, onExit }) => {
  const [loading, setLoading] = useState(false);
  const [specialty, setSpecialty] = useState(stats.location_specialty || "Não detectada");

  const detectLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      setTimeout(() => {
        const spec = lat < -23 ? "Crossfit & Endurance" : "Treino de Praia & Surf";
        setSpecialty(spec);
        updateStats({ ...stats, location_specialty: spec });
        setLoading(false);
      }, 1500);
    }, () => {
      setLoading(false);
      alert("Permissão de localização negada.");
    });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Região</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-lime-400/10 text-lime-400 rounded-full flex items-center justify-center mx-auto">
          <MapPin size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Especialidade Local</h3>
          <p className="text-xs text-slate-500">A IA sugere modalidades baseadas no seu ecossistema atual.</p>
        </div>
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-outfit font-black text-lime-400 uppercase italic">
          {loading ? "Sincronizando GPS..." : specialty}
        </div>
        <button onClick={detectLocation} className="w-full py-4 bg-lime-400 text-slate-950 rounded-2xl font-black uppercase tracking-widest text-xs">Sincronizar Localização</button>
      </section>
    </div>
  );
};

const ExportRelatorio: React.FC<{ stats: UserStats, onExit: () => void }> = ({ stats, onExit }) => {
  const data = [
    { name: 'Seg', vol: 4000 },
    { name: 'Ter', vol: 3000 },
    { name: 'Qua', vol: 2000 },
    { name: 'Qui', vol: 5780 },
    { name: 'Sex', vol: 4890 },
    { name: 'Sab', vol: 2390 },
  ];

  const downloadPDF = () => {
    const reportText = `RELATÓRIO BIO-VIBEFIT\nUsuário: ${stats.name || 'Atleta'}\nVolume Semanal: 22.1k kg\nNível: ${stats.level}`;
    const blob = new Blob([reportText], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `VibeRelatorio_${stats.user_id}.pdf`;
    link.click();
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Bio-Relatório</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
             <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Performance Semanal</h4>
             <div className="text-2xl font-outfit font-black text-white">Análise de Carga</div>
          </div>
          <BarChart3 className="text-lime-400" size={24} />
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
              <Bar dataKey="vol" radius={[4, 4, 0, 0]} fill="#84cc16" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <button onClick={downloadPDF} className="w-full py-4 bg-lime-400 text-slate-950 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
          <Download size={18} /> Baixar PDF Analisado
        </button>
      </section>
    </div>
  );
};

const AchievementsJourney: React.FC<{ stats: UserStats, onExit: () => void }> = ({ stats, onExit }) => {
  const milestones = [
    { label: 'O Guardião', xpNeeded: 0, icon: ShieldCheck, color: 'text-blue-400' },
    { label: 'Fogo Constante', xpNeeded: 500, icon: Zap, color: 'text-amber-400' },
    { label: 'Mestre Bio', xpNeeded: 1500, icon: Award, color: 'text-purple-400' },
    { label: 'Inquebrável', xpNeeded: 3000, icon: Lock, color: 'text-red-400' },
    { label: 'Titã', xpNeeded: 6000, icon: Star, color: 'text-lime-400' },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic">Jornada Bio</h2>
        <button onClick={onExit} className="p-2 bg-slate-900 rounded-xl text-slate-400"><X size={20} /></button>
      </div>

      <div className="relative pl-8 space-y-12">
        <div className="absolute left-12 top-4 bottom-4 w-1 bg-slate-800 rounded-full" />
        
        {milestones.map((m, i) => {
          const unlocked = stats.xp >= m.xpNeeded;
          return (
            <div key={m.label} className={`relative flex items-center gap-8 transition-opacity ${unlocked ? 'opacity-100' : 'opacity-30'}`}>
              <div className={`z-10 w-10 h-10 rounded-full border-4 border-slate-950 flex items-center justify-center ${unlocked ? 'bg-lime-400 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
                <m.icon size={18} />
              </div>
              <div className="flex-1 bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-outfit font-black uppercase text-sm">{m.label}</h4>
                  <span className="text-[10px] font-bold text-slate-500">{m.xpNeeded} XP</span>
                </div>
                {unlocked ? (
                  <div className="text-[9px] font-black uppercase text-lime-400 flex items-center gap-1">
                    <ShieldCheck size={10} /> Conquista Desbloqueada
                  </div>
                ) : (
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-700" style={{width: `${(stats.xp / m.xpNeeded) * 100}%`}} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- COMPONENTES AUXILIARES ---

const EvolutionAvatar: React.FC<{ stats: UserStats }> = ({ stats }) => (
  <section className="flex flex-col items-center space-y-6 pt-4">
    <div className="relative">
      <div className="absolute inset-0 bg-lime-400/20 blur-3xl rounded-full scale-150 animate-pulse" />
      <div className="relative w-40 h-40 rounded-full border-[8px] border-slate-900 p-1 bg-slate-950 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 border-[3px] border-lime-400 border-t-transparent rounded-full animate-spin-slow" />
        <img 
          src={stats.avatar_image || `https://api.dicebear.com/7.x/bottts/svg?seed=${stats.avatar_seed}&backgroundColor=0f172a`} 
          alt="Avatar" 
          className={`w-full h-full rounded-full bg-slate-900 ${stats.avatar_image ? 'object-cover' : 'p-4'}`} 
        />
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-lime-400 text-slate-950 px-4 py-1.5 rounded-full border-4 border-slate-950 font-black text-sm shadow-xl italic font-outfit">
        NÍVEL {stats.level}
      </div>
    </div>
    <div className="text-center space-y-2">
      <h2 className="text-3xl font-outfit font-black tracking-tight text-white uppercase italic">{stats.name || 'Novo Atleta'}</h2>
      <div className="flex items-center justify-center gap-2">
        <span className="text-[10px] text-lime-400 font-black uppercase tracking-widest flex items-center gap-1"><Star size={10} fill="currentColor" /> Membro VibeFit</span>
      </div>
    </div>
  </section>
);

const AchievementsPreview: React.FC<{ stats: UserStats, onDetail: () => void }> = ({ onDetail }) => (
  <section className="space-y-4">
    <div className="flex justify-between items-center px-1">
      <h3 className="font-outfit font-black text-lg uppercase italic tracking-tighter text-white">Sua Jornada</h3>
      <button onClick={onDetail} className="text-[10px] font-black text-lime-400 uppercase tracking-widest">Ver Mapa Completo</button>
    </div>
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex items-center gap-6 group cursor-pointer active:scale-95 transition-all" onClick={onDetail}>
      <div className="p-4 bg-lime-400/10 text-lime-400 rounded-2xl">
        <TrendingUp size={32} />
      </div>
      <div className="flex-1 space-y-1">
        <h4 className="font-bold text-white">Progresso de Carreira</h4>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
           <div className="h-full bg-lime-400 w-[15%]" />
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Próximo: Fogo Constante (500 XP)</p>
      </div>
    </div>
  </section>
);

const SettingsSection: React.FC<{ onNavigate: (v: string) => void }> = ({ onNavigate }) => {
  const settings = [
    { label: 'Perfil & Dados Bio', id: 'edit-bio', icon: User, color: 'text-blue-400' },
    { label: 'Notificações & Alertas', id: 'notifications', icon: Bell, color: 'text-amber-400' },
    { label: 'Privacidade & Segurança', id: 'privacy', icon: Shield, color: 'text-lime-400' },
    { label: 'Preferências do App', id: 'preferences', icon: SettingsIcon, color: 'text-slate-400' },
    { label: 'Idioma & Região', id: 'region', icon: Globe, color: 'text-indigo-400' },
    { label: 'Exportar Relatório Bio', id: 'export', icon: FileText, color: 'text-slate-200' },
  ];

  return (
    <section className="space-y-4">
      <h3 className="font-outfit font-black text-lg px-1 uppercase italic text-white">Configurações</h3>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden divide-y divide-slate-800/50">
        {settings.map((item) => (
          <button key={item.id} onClick={() => onNavigate(item.id)} className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group active:bg-slate-800">
            <div className="flex items-center gap-4">
              <div className={`p-2.5 bg-slate-950 rounded-xl ${item.color} group-hover:scale-110 transition-transform`}><item.icon size={18} /></div>
              <span className="font-bold text-sm text-slate-300 group-hover:text-white transition-colors">{item.label}</span>
            </div>
            <ChevronRight size={16} className="text-slate-600" />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ProfileView;
