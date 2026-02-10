import React, { useState } from 'react';
import { Home } from './components/Home';
import { Breathe } from './components/Breathe';
import { RealityCheck } from './components/RealityCheck';
import { Uplift } from './components/Uplift';
import { Journal } from './components/Journal';
import { Dashboard } from './components/Dashboard';
import { Achievements } from './components/Achievements';
import { Navigation } from './components/Navigation';
import { IntroTrace } from './components/IntroTrace';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [introCompleted, setIntroCompleted] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home onChangeView={setCurrentView} />;
      case AppView.BREATHE:
        return <Breathe />;
      case AppView.REALITY_CHECK:
        return <RealityCheck />;
      case AppView.UPLIFT:
        return <Uplift />;
      case AppView.JOURNAL:
        return <Journal />;
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.ACHIEVEMENTS:
        return <Achievements onBack={() => setCurrentView(AppView.HOME)} />;
      default:
        return <Home onChangeView={setCurrentView} />;
    }
  };

  return (
    <>
        {!introCompleted && (
            <IntroTrace onComplete={() => setIntroCompleted(true)} />
        )}
        
        <div className={`h-screen w-screen bg-[#fbf7ff] flex justify-center overflow-hidden transition-opacity duration-1000 ${introCompleted ? 'opacity-100' : 'opacity-0'}`}>
        {/* Mobile-first container constraint */}
        <div className="w-full max-w-md bg-[#fbf7ff] h-full shadow-2xl relative flex flex-col">
            {/* Main Content Area */}
            <main className="flex-1 overflow-hidden relative">
            {renderView()}
            </main>
            
            {/* Navigation */}
            {currentView !== AppView.ACHIEVEMENTS && (
                <Navigation currentView={currentView} onChangeView={setCurrentView} />
            )}
        </div>
        </div>
    </>
  );
};

export default App;