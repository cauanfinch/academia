
export type View = 'home' | 'training' | 'scanner' | 'mobility' | 'prevention' | 'relax' | 'profile' | 'history' | 'active-workout' | 'bio-hub' | 'missions';

export interface UserStats {
  user_id: string;
  name: string;
  avatar_seed: string;
  avatar_image?: string;
  weight: number;
  height: number;
  goal: 'emagrecer' | 'hipertrofia' | 'saude';
  targetWeight: number;
  weeklyFrequency: number;
  activeDays: number;
  currentStreak: number; 
  performanceScore: number;
  biologicalAge: number;
  recoveryScore: number; 
  consistencyScore: number;
  level: number;
  xp: number;
  fatigue_score: number;
  pain_level: number;
  workouts_completed: number;
  training_level: 'iniciante' | 'avancado' | 'profissional';
  training_base: 'academia' | 'casa' | 'hibrido';
  language: string;
  notifications_enabled: boolean;
  workout_reminders: boolean;
  location_specialty?: string;
}

export interface MonthlyChallenge {
  day: number;
  title: string;
  description: string;
  xp: number;
  category: 'strength' | 'bio' | 'discipline' | 'recovery';
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: 'daily' | 'epic' | 'legendary' | 'bio';
  difficulty: 'EASY' | 'HARD' | 'INSANE';
  progress: number;
  target: number;
  completed: boolean;
  iconType: 'flame' | 'target' | 'bolt' | 'shield';
}

export interface BioCheckIn {
  fatigue: number;
  fatigueHistory: { day: string; val: number }[];
  pains: Record<string, number>; 
  deloadActive: boolean;
}

export interface Track {
  id: string;
  name: string;
  url: string;
  category: 'Meditação' | 'Treino' | 'Foco' | 'Natureza';
  author: string;
}

export interface BioHackTask {
  id: string;
  title: string;
  desc: string;
  completed: boolean;
  iconType: string;
}

export interface Workout {
  id: string;
  name: string;
  category: 'gym' | 'home' | 'mobility';
  level: 'iniciante' | 'intermediario' | 'avancado';
  duration: string;
  exercises: Exercise[];
  image: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscles: string[];
  sets: string;
  reps: string;
  rest: string;
  lastLoad?: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  workoutName: string;
  duration: string;
  category: 'gym' | 'home' | 'mobility';
  caloriesBurned: number;
}

export interface DailyTask {
  id: string;
  label: string;
  completed: boolean;
  type: 'water' | 'steps' | 'workout' | 'mobility';
}

export interface EquipmentScanResult {
  name: string;
  muscles: string[];
  execution: string;
  commonErrors: string[];
  tips: string;
  formAdvice?: string;
}
