
import React, { useState, useEffect } from 'react';
import { MOCK_WORKOUTS } from '../constants';
import { ChevronLeft, ChevronRight, Timer, Play, Pause, CheckCircle2, Info } from 'lucide-react';

const ActiveWorkoutView: React.FC = () => {
  const workout = MOCK_WORKOUTS[0]; // Seleção simples para demo
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);

  const currentExercise = workout.exercises[currentExerciseIndex];

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setTimeLeft(60);
    setIsActive(false);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      resetTimer();
    } else {
      window.location.hash = 'history';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-outfit font-black text-white">{workout.name}</h2>
          <p className="text-xs text-lime-400 font-bold uppercase tracking-widest">Exercício {currentExerciseIndex + 1} de {workout.exercises.length}</p>
        </div>
        <button onClick={() => window.location.hash = 'training'} className="p-2 bg-slate-900 rounded-xl text-slate-500">
          Sair
        </button>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="aspect-video bg-slate-800 flex items-center justify-center relative">
          <img 
            src={`https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80`} 
            className="w-full h-full object-cover opacity-50" 
            alt="Demo" 
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-16 h-16 bg-lime-400 rounded-full flex items-center justify-center text-slate-950 shadow-xl shadow-lime-500/20">
               <Play size={32} fill="currentColor" />
             </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-outfit font-black">{currentExercise.name}</h3>
            <button className="text-slate-500"><Info size={20} /></button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-500 font-bold uppercase">Séries</div>
              <div className="text-xl font-outfit font-black text-white">{currentExercise.sets}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-500 font-bold uppercase">Reps</div>
              <div className="text-xl font-outfit font-black text-white">{currentExercise.reps}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center">
              <div className="text-xs text-slate-500 font-bold uppercase">Peso</div>
              <div className="text-xl font-outfit font-black text-lime-400">--</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timer de Descanso */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center ${timeLeft < 10 ? 'border-red-500 text-red-500' : 'border-lime-400 text-lime-400'}`}>
            <span className="text-xl font-outfit font-black">{timeLeft}s</span>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-bold uppercase">Descanso</div>
            <div className="text-sm font-bold text-white">{isActive ? 'Cronômetro Rodando' : 'Pronto para Descansar?'}</div>
          </div>
        </div>
        <button 
          onClick={toggleTimer}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isActive ? 'bg-slate-800 text-slate-300' : 'bg-lime-400 text-slate-950'}`}
        >
          {isActive ? <Pause size={24} /> : <Play size={24} />}
        </button>
      </section>

      <button 
        onClick={nextExercise}
        className="w-full py-5 bg-lime-400 text-slate-950 rounded-3xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-2 shadow-xl shadow-lime-500/20 active:scale-95 transition-all"
      >
        {currentExerciseIndex === workout.exercises.length - 1 ? 'CONCLUIR TREINO' : 'PRÓXIMO EXERCÍCIO'} 
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default ActiveWorkoutView;
