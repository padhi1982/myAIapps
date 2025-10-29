import React, { useEffect, useState } from 'react';
import { VibeTheme, Deal as DealType } from '../types';
import { MOCK_DEALS } from '../constants';

interface DealsProps {
  theme: VibeTheme;
}

const DealCard: React.FC<{ deal: DealType, theme: VibeTheme }> = ({ deal, theme }) => (
  <div className={`p-4 rounded-2xl ${theme.primary} flex items-center space-x-4`}>
    <img src={deal.logoUrl} alt={deal.merchant} className="w-16 h-16 rounded-xl object-cover" />
    <div className="flex-1">
      <h4 className="font-bold text-md">{deal.merchant}</h4>
      <p className={`${theme.accent} font-semibold text-sm`}>{deal.offer}</p>
    </div>
    <div className="text-right">
      <p className="text-sm font-medium">{deal.distance}</p>
      <p className={`text-xs ${theme.textMuted}`}>away</p>
    </div>
  </div>
);

export const Deals: React.FC<DealsProps> = ({ theme }) => {
  const [locationStatus, setLocationStatus] = useState<'pending' | 'success' | 'error'>('pending');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => setLocationStatus('success'),
        () => setLocationStatus('error')
      );
    } else {
      setLocationStatus('error');
    }
  }, []);

  return (
    <div className={`p-4 md:px-6 space-y-4 ${theme.text}`}>
      <h2 className="text-2xl font-extrabold tracking-tight">The Drop</h2>
      {locationStatus === 'pending' && <p className={theme.textMuted}>Getting your location to find nearby deals...</p>}
      {locationStatus === 'error' && <p className="text-red-400">Couldn't get your location. Showing default deals.</p>}
      {locationStatus !== 'pending' && (
        <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
          {MOCK_DEALS.map(deal => (
            <DealCard key={deal.id} deal={deal} theme={theme} />
          ))}
        </div>
      )}
    </div>
  );
};