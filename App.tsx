import React, { useState } from 'react';
import { Vibe, View, User, Playlist } from './types';
import { VIBE_THEMES, MOCK_USER, MOCK_PLAYLISTS } from './constants';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { Playlists } from './components/Playlists';
import { VibeOracle } from './components/VibeCoach';
import { Deals } from './components/Deals';
import { SideNav } from './components/SideNav';
import { Social } from './components/Social';

const App: React.FC = () => {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [vibe, setVibe] = useState<Vibe>(Vibe.Calm);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [playlists] = useState<Playlist[]>(MOCK_PLAYLISTS);

  const theme = VIBE_THEMES[vibe];

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard user={user} theme={theme} setUser={setUser} />;
      case 'playlists':
        return <Playlists theme={theme} />;
      case 'oracle':
        return <VibeOracle theme={theme} playlists={playlists} />;
      case 'deals':
        return <Deals theme={theme} />;
      case 'social':
        return <Social theme={theme} user={user} setUser={setUser} />;
      default:
        return <Dashboard user={user} theme={theme} setUser={setUser} />;
    }
  };

  return (
    <div className={`h-full font-sans transition-colors duration-500 ${theme.bg} flex`}>
      <SideNav activeView={activeView} setActiveView={setActiveView} theme={theme} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} vibe={vibe} onVibeChange={setVibe} />
        <main className="flex-1 overflow-y-auto pb-24 md:pb-6">
          {renderContent()}
        </main>
        <BottomNav activeView={activeView} setActiveView={setActiveView} theme={theme} />
      </div>
    </div>
  );
};

export default App;