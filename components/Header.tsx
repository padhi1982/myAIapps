import React from 'react';
import { User, Vibe, VibeTheme } from '../types';
import { VIBE_THEMES } from '../constants';

interface HeaderProps {
  user: User;
  vibe: Vibe;
  onVibeChange: (vibe: Vibe) => void;
}

const VibeSelector: React.FC<{ currentVibe: Vibe, onVibeChange: (vibe: Vibe) => void }> = ({ currentVibe, onVibeChange }) => {
  return (
    <div className="flex items-center space-x-2 bg-black/30 rounded-full p-1 text-xs">
      {Object.values(Vibe).map((vibe) => (
        <button
          key={vibe}
          onClick={() => onVibeChange(vibe)}
          className={`px-3 py-1 rounded-full transition-colors duration-300 ${
            currentVibe === vibe
              ? 'bg-white/90 text-black font-semibold'
              : 'text-white/70 hover:bg-white/20'
          }`}
        >
          {vibe}
        </button>
      ))}
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ user, vibe, onVibeChange }) => {
  const theme = VIBE_THEMES[vibe];
  const xpForNextLevel = user.level * 500;
  const xpPercentage = (user.xp / xpForNextLevel) * 100;

  return (
    <header className={`p-4 pt-6 md:px-6 flex justify-between items-start ${theme.text} md:border-b md:border-white/10 md:pt-4 md:pb-4 shrink-0`}>
      <div className="flex items-center space-x-3">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full border-2 border-white/50" />
        ) : (
          <div className={`w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center ${theme.secondary}`}>
            <span className="font-bold text-lg">{user.name.charAt(0)}</span>
          </div>
        )}
        <div className="flex-1">
            <div className="flex items-baseline space-x-2">
                <h1 className="font-bold text-lg">{user.name}</h1>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/50`}>
                    LVL {user.level}
                </span>
            </div>
            <div className="w-full bg-black/30 rounded-full h-1.5 mt-1.5">
                <div 
                    className="bg-amber-400 h-1.5 rounded-full"
                    style={{ width: `${xpPercentage}%`}}
                ></div>
            </div>
        </div>
      </div>
      <VibeSelector currentVibe={vibe} onVibeChange={onVibeChange} />
    </header>
  );
};