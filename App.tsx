
import React, { useState, useEffect } from 'react';
import { View, UserStats } from './types';
import HomeView from './components/HomeView';
import TrainingView from './components/TrainingView';
import EquipmentScanner from './components/EquipmentScanner';
import BioHubView from './components/BioHubView';
import ProfileView from './components/ProfileView';
import HistoryView from './components/HistoryView';
import ActiveWorkoutView from './components/ActiveWorkoutView';
import MissionsView from './components/MissionsView';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [userStats, setUserStats] = useState<UserStats>({
    user_id: 'vibe_atleta_01',
    name: '',
    avatar_seed: 'VibeSeed',
    avatar_image: undefined,
    weight: 0,
    height: 0,
    goal: 'saude',
    targetWeight: 0,
    weeklyFrequency: 0,
    activeDays: 0,
    currentStreak: 0,
    performanceScore: 0,
    biologicalAge: 0,
    recoveryScore: 100,
    consistencyScore: 0,
    level: 1,
    xp: 0,
    fatigue_score: 0,
    pain_level: 0,
    workouts_completed: 0,
    training_level: 'iniciante',
    training_base: 'hibrido',
    language: 'Português (BR)',
    notifications_enabled: true,
    workout_reminders: true,
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      
      switch (hash) {
        case '':
        case 'home':
          setCurrentView('home');
          break;
        case 'training':
          setCurrentView('training');
          break;
        case 'mobility':
          setCurrentView('mobility');
          break;
        case 'prevention':
          setCurrentView('prevention');
          break;
        case 'relax':
          setCurrentView('relax');
          break;
        case 'profile':
          setCurrentView('profile');
          break;
        case 'scanner':
          setCurrentView('scanner');
          break;
        case 'history':
          setCurrentView('history');
          break;
        case 'active-workout':
          setCurrentView('active-workout');
          break;
        case 'bio-hub':
          setCurrentView('bio-hub');
          break;
        case 'missions':
          setCurrentView('missions');
          break;
        default:
          window.location.hash = 'home';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); 
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView stats={userStats} />;
      case 'training': return <TrainingView />;
      case 'scanner': return <EquipmentScanner />;
      case 'bio-hub': 
      case 'mobility':
      case 'prevention':
      case 'relax': return <BioHubView subView={currentView} />;
      case 'profile': return <ProfileView stats={userStats} updateStats={setUserStats} />;
      case 'history': return <HistoryView />;
      case 'active-workout': return <ActiveWorkoutView />;
      case 'missions': return <MissionsView />;
      default: return <HomeView stats={userStats} />;
    }
  };

  const hideChrome = currentView === 'active-workout';

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden pb-24">
      {!hideChrome && <Header view={currentView} stats={userStats} />}
      
      <main className={`flex-1 w-full max-w-lg mx-auto p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ${hideChrome ? 'pt-8' : ''}`}>
        {renderView()}
      </main>

      {!hideChrome && <BottomNav currentView={currentView} setView={(v) => window.location.hash = v} />}
    </div>
  );
};

export default App;
