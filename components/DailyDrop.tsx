import React, { useState } from 'react';
import { VibeTheme } from '../types';
import { GiftIcon } from './icons/GiftIcon';

interface DailyDropProps {
    theme: VibeTheme;
    hasClaimed: boolean;
    onClaim: () => void;
}

const RewardModal: React.FC<{ theme: VibeTheme, onClose: () => void }> = ({ theme, onClose }) => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className={`w-full max-w-sm rounded-2xl p-6 text-center space-y-4 ${theme.bg} ${theme.text} border border-white/20 animate-fade-in-up`}>
            <p className="text-6xl">🎉</p>
            <h3 className="text-2xl font-bold">Daily Drop!</h3>
            <p className={`text-lg ${theme.textMuted}`}>
                You got <span className="font-bold text-amber-300">+150 XP!</span>
            </p>
            <p className="text-sm">Keep it up and level up your finances!</p>
            <button 
                onClick={onClose}
                className="w-full p-3 mt-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors"
            >
                Awesome!
            </button>
        </div>
    </div>
);

export const DailyDrop: React.FC<DailyDropProps> = ({ theme, hasClaimed, onClaim }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClaimClick = () => {
        if (hasClaimed) return;
        onClaim();
        setIsModalOpen(true);
    };

    return (
        <>
            <div className={`p-4 rounded-2xl ${theme.primary} flex items-center justify-between`}>
                <div className="flex items-center space-x-4">
                    <GiftIcon className={`w-8 h-8 ${theme.accent}`} />
                    <div>
                        <h3 className="font-bold text-lg">Daily Drop</h3>
                        <p className={`text-sm ${theme.textMuted}`}>
                            {hasClaimed ? "Come back tomorrow!" : "Your daily reward is ready."}
                        </p>
                    </div>
                </div>
                <button
                    onClick={handleClaimClick}
                    disabled={hasClaimed}
                    className={`px-6 py-2 rounded-full font-bold transition-all duration-300 transform
                        ${hasClaimed 
                            ? `bg-white/10 ${theme.textMuted} cursor-not-allowed` 
                            : 'bg-gradient-to-r from-pink-500 to-orange-400 hover:scale-105 shadow-lg'
                        }`}
                >
                    {hasClaimed ? "Claimed" : "Claim"}
                </button>
            </div>
            {isModalOpen && <RewardModal theme={theme} onClose={() => setIsModalOpen(false)} />}
        </>
    );
};