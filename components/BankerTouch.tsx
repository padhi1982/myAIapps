import React from 'react';
import { Playlist, CardDeal, VibeTheme } from '../types';
import { LightBulbIcon } from './icons/LightBulbIcon';

interface BankerTouchProps {
  playlists: Playlist[];
  cardDeals: CardDeal[];
  theme: VibeTheme;
}

export const BankerTouch: React.FC<BankerTouchProps> = ({ playlists, cardDeals, theme }) => {
  const findMatchingDeal = () => {
    for (const playlist of playlists) {
      if (playlist.goal - playlist.progress <= 0) continue; 
      const deal = cardDeals.find(d => d.category === playlist.category);
      if (deal) {
        return { playlist, deal };
      }
    }
    return null;
  };

  const match = findMatchingDeal();

  return (
    <div className={`p-4 rounded-2xl ${theme.primary} space-y-3`}>
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-full ${theme.secondary}`}>
            <LightBulbIcon className={`w-6 h-6 ${theme.accent}`} />
        </div>
        <div>
          <h3 className="text-lg font-bold">The Alpha</h3>
          <p className={`text-sm ${theme.textMuted}`}>Exclusive intel for your goals</p>
        </div>
      </div>

      {match ? (
        <div>
          <p className="text-sm mb-3">
            Hey! We noticed you're saving for your <span className="font-bold">"{match.playlist.title}"</span>. The <span className="font-bold">{match.deal.name}</span> could help you get there faster with <span className={`${theme.accent} font-semibold`}>{match.deal.reward}</span>.
          </p>
          <button className="w-full text-center p-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors text-sm">
            Learn More
          </button>
        </div>
      ) : (
        <p className="text-sm">
          Keep up the great work on your goals! You're crushing it. ✨
        </p>
      )}
    </div>
  );
};