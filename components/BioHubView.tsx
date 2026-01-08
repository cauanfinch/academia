
import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, ShieldAlert, Wind, Scale, 
  Brain, Timer, Moon, Activity, CheckCircle2,
  ChevronRight, Play, AlertCircle, Thermometer,
  Zap, Sun, Coffee, EyeOff, Music, Circle,
  TrendingDown, TrendingUp, Info, Headphones,
  Pause, SunMedium, MonitorOff, Droplet, ThermometerSnowflake,
  BookOpen, Volume2, Plus, PlusCircle, Trash2, X, ListMusic,
  Dumbbell, Edit2, Save, VolumeX, ListPlus
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { BioCheckIn, Track, BioHackTask } from '../types';

const AUDIO_LIBRARY: Track[] = [
  { id: 't1', name: 'Deep Zen Meditation', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', category: 'Meditação', author: 'Zen Labs' },
  { id: 't2', name: 'Focus Flow Lo-Fi', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', category: 'Foco', author: 'LoFi Studio' },
  { id: 't3', name: 'Power Training Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', category: 'Treino', author: 'Vibe Heavy' },
  { id: 't4', name: 'Alpha Waves Binaural', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', category: 'Foco', author: 'BrainSync' },
  { id: 't5', name: 'Ambient Forest', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', category: 'Natureza', author: 'Gaia Sounds' },
];

const INITIAL_HACKS: BioHackTask[] = [
  { id: 'h1', title: 'Luz Solar Matinal', desc: '15min de exposição para regular melatonina.', completed: false, iconType: 'sun' },
  { id: 'h2', title: 'Hidratação Bio', desc: '500ml de água com eletrólitos ao acordar.', completed: false, iconType: 'water' },
  { id: 'h3', title: 'Micro-Pausa Postural', desc: 'Corrigir ombros e cervical a cada 1h.', completed: false, iconType: 'monitor' },
  { id: 'h4', title: 'Banho Termogênico', desc: 'Ducha fria (1min) para choque vago.', completed: false, iconType: 'temp' }
];

const BioHubView: React.FC<{ subView: string }> = ({ subView }) => {
  const activeTab = subView === 'bio-hub' ? 'mobility' : subView;
  const [bioState, setBioState] = useState<BioCheckIn>({
    fatigue: 2,
    fatigueHistory: [{ day: 'Seg', val: 1 }, { day: 'Ter', val: 2 }, { day: 'Qua', val: 2 }, { day: 'Qui', val: 3 }, { day: 'Sex', val: 4 }, { day: 'Sab', val: 3 }, { day: 'Dom', val: 2 }],
    pains: { 'Lombar': 0, 'Ombros': 0, 'Joelhos': 0, 'Pescoço': 0, 'Punhos': 0, 'Quadríceps': 0, 'Isquiotibiais': 0, 'Glúteos': 0, 'Peitoral': 0, 'Antebraços': 0, 'Abdômen': 0, 'Panturrilhas': 0 },
    deloadActive: false
  });

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      <header className="space-y-1">
        <h2 className="text-2xl font-outfit font-black text-white uppercase italic tracking-tighter">Bio-Log Hub</h2>
        <p className="text-slate-500 text-sm font-medium">Controle sistêmico de performance.</p>
      </header>

      <div className="flex gap-2 p-1.5 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800/50 shadow-inner">
        {(['mobility', 'prevention', 'relax'] as const).map(tab => (
          <button 
            key={tab}
            onClick={() => window.location.hash = tab}
            className={`flex-1 py-2.5 text-[10px] font-black uppercase rounded-xl transition-all duration-300 ${
              activeTab === tab ? 'bg-slate-800 text-lime-400 shadow-lg border border-slate-700/50' : 'text-slate-500'
            }`}
          >
            {tab === 'mobility' ? 'Mobilidade' : tab === 'prevention' ? 'Prevenção' : 'Recuperação'}
          </button>
        ))}
      </div>

      {activeTab === 'mobility' && <MobilityModule />}
      {activeTab === 'prevention' && <PreventionModule state={bioState} setState={setBioState} />}
      {activeTab === 'relax' && <RelaxModule />}
    </div>
  );
};

const MobilityModule = () => (
  <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
    <h3 className="font-outfit font-black text-lg uppercase italic flex items-center gap-2 mb-4 text-purple-400"><Activity size={20} /> Bio-Amplitude</h3>
    <div className="grid grid-cols-2 gap-3">
      {['Ombros', 'Quadril', 'Lombar', 'Tornozelos'].map(j => (
        <div key={j} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex justify-between items-center group hover:border-purple-500/30 transition-all">
          <span className="text-xs font-bold text-slate-400">{j}</span>
          <span className="text-[10px] font-black text-lime-400">NORMAL</span>
        </div>
      ))}
    </div>
  </section>
);

const PreventionModule = ({ state, setState }: { state: BioCheckIn, setState: any }) => (
  <div className="space-y-8">
    <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
      <h3 className="font-outfit font-black text-lg flex items-center gap-2 italic uppercase text-blue-400"><Scale size={20} /> Fadiga Sistêmica</h3>
      <div className="h-32 w-full bg-slate-950/50 rounded-2xl p-2 border border-slate-800/30">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={state.fatigueHistory}>
            <Area type="monotone" dataKey="val" stroke="#60a5fa" fill="#60a5fa11" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-2">
        {[1,2,3,4,5].map(v => (
          <button key={v} onClick={() => setState({...state, fatigue: v})} className={`flex-1 py-4 rounded-xl border font-black transition-all ${state.fatigue === v ? 'bg-blue-400 border-blue-400 text-slate-950 scale-105 shadow-xl shadow-blue-400/20' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>{v}</button>
        ))}
      </div>
    </section>
  </div>
);

const RelaxModule = () => (
  <div className="space-y-8 pb-10">
    <VibeAudioEngine />
    <BioHackSystem />
    <SleepProtocol />
  </div>
);

const VibeAudioEngine = () => {
  const [activeCat, setActiveCat] = useState<'Meditação' | 'Treino' | 'Foco' | 'Natureza'>('Meditação');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [customTracks, setCustomTracks] = useState<Track[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTrack, setNewTrack] = useState({ name: '', url: '' });
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.onended = () => setPlayingId(null);
    }
  }, []);

  const togglePlay = (track: Track) => {
    if (!audioRef.current) return;
    if (playingId === track.id) {
      audioRef.current.pause();
      setPlayingId(null);
    } else {
      audioRef.current.src = track.url;
      audioRef.current.play().catch(console.error);
      setPlayingId(track.id);
    }
  };

  const addTrack = () => {
    if (!newTrack.name || !newTrack.url) return;
    setCustomTracks([...customTracks, { id: `c-${Date.now()}`, ...newTrack, category: activeCat, author: 'Sua Playlist' }]);
    setNewTrack({ name: '', url: '' });
    setShowAddForm(false);
  };

  const tracks = [...AUDIO_LIBRARY, ...customTracks].filter(t => t.category === activeCat);

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative">
      <div className="flex justify-between items-center">
        <h3 className="font-outfit font-black text-lg flex items-center gap-2 italic uppercase text-indigo-400"><Headphones size={20} /> Vibe-Audio Engine</h3>
        <button onClick={() => setShowAddForm(true)} className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl"><Plus size={18} /></button>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {['Meditação', 'Treino', 'Foco', 'Natureza'].map((cat: any) => (
          <button key={cat} onClick={() => setActiveCat(cat)} className={`px-4 py-2 rounded-full text-[10px] font-black uppercase whitespace-nowrap border ${activeCat === cat ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>{cat}</button>
        ))}
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
        {tracks.map(t => (
          <div key={t.id} onClick={() => togglePlay(t)} className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${playingId === t.id ? 'bg-indigo-500/20 border-indigo-400 shadow-inner' : 'bg-slate-950 border-slate-800'}`}>
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${playingId === t.id ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-500'}`}>{playingId === t.id ? <Volume2 size={16} className="animate-pulse" /> : <Music size={16} />}</div>
              <div>
                <h4 className={`text-xs font-bold ${playingId === t.id ? 'text-white' : 'text-slate-300'}`}>{t.name}</h4>
                <p className="text-[8px] font-black uppercase text-slate-600">{t.author}</p>
              </div>
            </div>
            {playingId === t.id ? <Pause size={16} className="text-indigo-400" /> : <Play size={16} className="text-slate-700" />}
          </div>
        ))}
      </div>
      {showAddForm && (
        <div className="absolute inset-0 bg-slate-950/98 z-50 p-6 flex flex-col justify-center animate-in zoom-in-95">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black font-outfit uppercase italic">Sync Custom Audio</h3>
              <button onClick={() => setShowAddForm(false)} className="p-2 text-slate-500"><X /></button>
           </div>
           <div className="space-y-4">
              <input type="text" placeholder="Nome" value={newTrack.name} onChange={e => setNewTrack({...newTrack, name: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-sm font-bold" />
              <input type="text" placeholder="URL (mp3)" value={newTrack.url} onChange={e => setNewTrack({...newTrack, url: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs font-mono" />
              <button onClick={addTrack} className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl">Salvar Playlist</button>
           </div>
        </div>
      )}
    </section>
  );
};

const BioHackSystem = () => {
  const [tasks, setTasks] = useState<BioHackTask[]>(INITIAL_HACKS);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({ title: '', desc: '' });

  const addTask = () => {
    if (!formValues.title) return;
    setTasks([...tasks, { id: `c-${Date.now()}`, ...formValues, completed: false, iconType: 'bolt' }]);
    setFormValues({ title: '', desc: '' });
    setShowAdd(false);
  };

  const removeTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));
  const toggleTask = (id: string) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  return (
    <section className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-outfit font-black text-lg uppercase italic flex items-center gap-2 text-lime-400"><Zap size={20} /> Bio-Hacking Lab</h3>
        <button onClick={() => setShowAdd(true)} className="text-[10px] font-black text-lime-400 uppercase tracking-widest flex items-center gap-1"><PlusCircle size={14} /> Novo Hack</button>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {tasks.map(task => (
          <div key={task.id} className={`p-4 rounded-2xl border flex flex-col gap-3 transition-all ${task.completed ? 'bg-lime-400/10 border-lime-400/20 opacity-80' : 'bg-slate-900 border-slate-800'}`}>
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleTask(task.id)}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${task.completed ? 'bg-lime-400 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>{task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}</div>
                <div className="flex-1">
                  <h4 className={`text-sm font-bold ${task.completed ? 'text-lime-400/50 line-through' : 'text-white'}`}>{task.title}</h4>
                  <p className="text-[9px] text-slate-500 font-medium leading-tight">{task.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => { setEditingId(task.id); setFormValues({title: task.title, desc: task.desc}); }} className="p-2 text-slate-700 hover:text-white"><Edit2 size={14} /></button>
                <button onClick={() => removeTask(task.id)} className="p-2 text-slate-700 hover:text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
            {editingId === task.id && (
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 animate-in slide-in-from-top-2">
                 <input type="text" value={formValues.title} onChange={e => setFormValues({...formValues, title: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs font-bold text-white" />
                 <textarea value={formValues.desc} onChange={e => setFormValues({...formValues, desc: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-[10px] font-medium text-slate-400" />
                 <button onClick={() => { setTasks(tasks.map(t => t.id === editingId ? { ...t, ...formValues } : t)); setEditingId(null); }} className="w-full py-2 bg-lime-400 text-slate-950 rounded-lg font-black uppercase text-[9px] flex items-center justify-center gap-2"><Save size={12} /> Salvar</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md p-8 flex flex-col justify-center animate-in zoom-in-95">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black font-outfit uppercase italic">Custom Bio-Hack</h3>
            <button onClick={() => setShowAdd(false)} className="p-2 text-slate-500"><X /></button>
          </div>
          <div className="space-y-4">
             <input type="text" placeholder="Título" value={formValues.title} onChange={e => setFormValues({...formValues, title: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-sm font-bold text-white" />
             <textarea placeholder="Descrição" value={formValues.desc} onChange={e => setFormValues({...formValues, desc: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs font-medium text-slate-300" />
             <button onClick={addTask} className="w-full py-4 bg-lime-400 text-slate-950 rounded-2xl font-black uppercase text-xs tracking-widest">Integrar ao Protocolo</button>
          </div>
        </div>
      )}
    </section>
  );
};

const SleepProtocol = () => (
  <section className="space-y-4">
    <div className="flex justify-between items-end px-1">
      <h3 className="font-outfit font-black text-lg uppercase italic flex items-center gap-2 text-indigo-400"><Moon size={20} /> Enciclopédia do Sono</h3>
      <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Ritmo Circadiano</span>
    </div>
    <div className="grid grid-cols-1 gap-3">
      {[
        { title: 'Protocolo 3-2-1', desc: '3h sem comida, 2h sem trabalho, 1h sem telas.', icon: Timer, color: 'text-amber-400' },
        { title: 'Escuridão & Frio', desc: 'Quarto em 19°C e blackout total para melatonina.', icon: ThermometerSnowflake, color: 'text-indigo-400' },
        { title: 'Magnésio Bio-D', desc: '400mg de glicinato 30min antes de deitar.', icon: Coffee, color: 'text-purple-400' },
        { title: 'Ruído Branco/Rosa', desc: 'Elimine distrações auditivas com sons constantes.', icon: Volume2, color: 'text-blue-400' },
        { title: 'Banho Quente', desc: 'Aumenta a circulação periférica para baixar a core temp.', icon: Droplet, color: 'text-cyan-400' }
      ].map((tip, idx) => (
        <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-3xl flex items-start gap-4 hover:border-indigo-500/30 transition-all">
          <div className={`p-3 bg-slate-950 rounded-2xl ${tip.color} shadow-lg shadow-black/50`}><tip.icon size={20} /></div>
          <div className="space-y-1">
            <h4 className="text-xs font-black uppercase tracking-tight text-white">{tip.title}</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{tip.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default BioHubView;
