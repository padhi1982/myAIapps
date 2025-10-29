import React, { useState } from 'react';
import { VibeTheme, Playlist, GrowthPlan } from '../types';
import { MOCK_PLAYLISTS, MOCK_GROWTH_PLANS } from '../constants';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { PlusCircleIcon } from './icons/PlusCircleIcon';


interface PlaylistsProps {
  theme: VibeTheme;
}

const PlaylistCard: React.FC<{ playlist: Playlist, theme: VibeTheme }> = ({ playlist, theme }) => {
  const progressPercentage = (playlist.progress / playlist.goal) * 100;

  return (
    <div className={`p-4 rounded-2xl ${theme.primary} flex flex-col space-y-3`}>
      <div className="flex justify-between items-start">
        <div>
          <h4 className="text-lg font-bold">{playlist.title}</h4>
          <p className={`text-sm ${theme.textMuted}`}>{playlist.description}</p>
        </div>
        <span className="text-3xl">{playlist.emoji}</span>
      </div>
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className={`${theme.textMuted}`}>${playlist.progress.toLocaleString()}</span>
          <span className={`${theme.textMuted}`}>${playlist.goal.toLocaleString()}</span>
        </div>
        <div className={`w-full h-2 rounded-full ${theme.secondary}`}>
          <div className={`h-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500`} style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>
    </div>
  );
};

const AutomateInvestmentModal: React.FC<{
    plan: GrowthPlan;
    theme: VibeTheme;
    onClose: () => void;
}> = ({ plan, theme, onClose }) => {
    const [amount, setAmount] = useState('');
    const [frequency, setFrequency] = useState<'Weekly' | 'Bi-Weekly' | 'Monthly'>('Monthly');
    const [step, setStep] = useState<'form' | 'success'>('form');

    const handleAutomate = () => {
        if (!amount || parseFloat(amount) <= 0) {
            return;
        }
        setStep('success');
        setTimeout(() => {
            onClose();
        }, 2500);
    };

    const frequencies = ['Weekly', 'Bi-Weekly', 'Monthly'];
    const suggestedAmounts = [25, 50, 100];

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20 transition-all duration-300`}>
                {step === 'form' ? (
                    <>
                        <div className="flex items-center space-x-3">
                            <span className="text-3xl">{plan.emoji}</span>
                            <div>
                                <h3 className="text-lg font-bold">Automate for {plan.title}</h3>
                                <p className={`text-sm ${theme.textMuted}`}>Set up a recurring investment.</p>
                            </div>
                        </div>
                        
                        <div>
                            <label className={`block text-sm font-medium mb-1 ${theme.textMuted}`}>Amount</label>
                            <div className="relative">
                                <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${theme.textMuted}`}>$</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="50.00"
                                    className={`w-full p-3 pl-8 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 transition ${theme.accent.replace('text-', 'focus:ring-')} text-2xl font-bold ${theme.text} ${theme.textMuted.split('/')[0].replace('text-', 'placeholder:text-')}`}
                                />
                            </div>
                            <div className="flex space-x-2 mt-2">
                                {suggestedAmounts.map(sa => (
                                    <button
                                        key={sa}
                                        onClick={() => setAmount(String(sa))}
                                        className={`flex-1 py-2 px-1 text-sm rounded-lg transition-colors duration-200 ${
                                            amount === String(sa)
                                                ? 'bg-blue-600/80 font-bold'
                                                : 'bg-white/10 hover:bg-white/20'
                                        }`}
                                    >
                                        ${sa}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className={`block text-sm font-medium mb-2 ${theme.textMuted}`}>Frequency</label>
                            <div className="flex space-x-2">
                                {frequencies.map(freq => (
                                    <button
                                        key={freq}
                                        onClick={() => setFrequency(freq as any)}
                                        className={`flex-1 py-2 px-1 text-sm rounded-lg transition-colors duration-200 ${
                                            frequency === freq
                                                ? 'bg-blue-600 font-bold'
                                                : `bg-white/10 hover:bg-white/20`
                                        }`}
                                    >
                                        {freq}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <button onClick={handleAutomate} className="w-full p-3 mt-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors">
                            Set Up Automation
                        </button>
                        <button onClick={onClose} className={`w-full p-2 rounded-lg hover:bg-white/10 text-sm transition-colors ${theme.textMuted}`}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <div className="text-center py-8 space-y-3">
                        <p className="text-5xl">🚀</p>
                        <h3 className="text-xl font-bold">Automation Set!</h3>
                        <p className={theme.textMuted}>
                            You're now investing ${parseFloat(amount).toFixed(2)} {frequency.toLowerCase()} into your "{plan.title}". The future is bright!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

const GrowthPlanCard: React.FC<{ plan: GrowthPlan, theme: VibeTheme, onAutomateClick: () => void }> = ({ plan, theme, onAutomateClick }) => {
    return (
        <div className={`p-4 rounded-2xl ${theme.secondary} flex items-center space-x-4`}>
            <div className={`p-3 rounded-full ${theme.primary}`}>
                <TrendingUpIcon className={`w-6 h-6 ${theme.accent}`} />
            </div>
            <div className="flex-grow">
                <h4 className="font-bold">{plan.title}</h4>
                <p className={`text-sm ${theme.textMuted}`}>{plan.description}</p>
                 <p className="text-lg font-bold mt-1">${plan.balance.toLocaleString()}</p>
            </div>
            <button 
                onClick={onAutomateClick}
                className={`flex-shrink-0 flex flex-col items-center justify-center space-y-1 p-2 rounded-lg transition-colors duration-200 hover:bg-white/10 ${theme.textMuted}`}
                aria-label={`Automate investment for ${plan.title}`}
            >
                <PlusCircleIcon className={`w-7 h-7 ${theme.accent}`} />
                <span className="text-xs font-semibold">Automate</span>
            </button>
        </div>
    );
};


export const Playlists: React.FC<PlaylistsProps> = ({ theme }) => {
  const [automatingPlan, setAutomatingPlan] = useState<GrowthPlan | null>(null);

  return (
    <>
        <div className={`p-4 md:px-6 space-y-6 ${theme.text}`}>
        <div>
            <h2 className="text-2xl font-extrabold tracking-tight mb-4">Your Stacks 🥞</h2>
            <div className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
                {MOCK_PLAYLISTS.map(playlist => (
                    <PlaylistCard key={playlist.id} playlist={playlist} theme={theme} />
                ))}
            </div>
        </div>
        <div>
            <h2 className="text-2xl font-extrabold tracking-tight mb-4">The Long Game 🎯</h2>
            <div className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
                {MOCK_GROWTH_PLANS.map(plan => (
                    <GrowthPlanCard 
                        key={plan.id} 
                        plan={plan} 
                        theme={theme} 
                        onAutomateClick={() => setAutomatingPlan(plan)}
                    />
                ))}
            </div>
        </div>
        </div>
        {automatingPlan && (
            <AutomateInvestmentModal 
                plan={automatingPlan} 
                theme={theme} 
                onClose={() => setAutomatingPlan(null)} 
            />
        )}
    </>
  );
};