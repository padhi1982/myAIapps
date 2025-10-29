import React, { useState } from 'react';
import { VibeTheme, ChatAction } from '../types';

interface OpenAccountModalProps {
  action: ChatAction;
  theme: VibeTheme;
  onClose: () => void;
}

export const OpenAccountModal: React.FC<OpenAccountModalProps> = ({ action, theme, onClose }) => {
    const [amount, setAmount] = useState('');
    const [step, setStep] =useState<'form' | 'success'>('form');

    const productDetails = {
        CREATE_CD: {
            title: 'Certificate of Deposit (CD)',
            description: 'Lock in a fixed interest rate for a set term.',
            emoji: '🔒'
        },
        CREATE_HYSA: {
            title: 'High-Yield Savings',
            description: 'Earn more on your savings with a competitive interest rate.',
            emoji: '📈'
        }
    };

    const details = productDetails[action.type as keyof typeof productDetails] || { title: action.label, description: '', emoji: '💸' };

    const handleConfirm = () => {
        if (!amount || parseFloat(amount) <= 0) return;
        setStep('success');
        setTimeout(onClose, 2500);
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20 transition-all duration-300`}>
                 {step === 'form' ? (
                    <>
                        <div className="flex items-center space-x-3">
                            <span className="text-3xl">{details.emoji}</span>
                            <div>
                                <h3 className="text-lg font-bold">Open a {details.title}</h3>
                                <p className={`text-sm ${theme.textMuted}`}>{details.description}</p>
                            </div>
                        </div>

                        <div>
                            <label className={`block text-sm font-medium mb-1 ${theme.textMuted}`}>Initial Deposit</label>
                            <div className="relative">
                                <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${theme.textMuted}`}>$</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="500.00"
                                    className={`w-full p-3 pl-8 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 transition ${theme.accent.replace('text-', 'focus:ring-')} text-2xl font-bold ${theme.text} ${theme.textMuted.split('/')[0].replace('text-', 'placeholder:text-')}`}
                                />
                            </div>
                        </div>

                        <button onClick={handleConfirm} disabled={!amount || parseFloat(amount) <= 0} className="w-full p-3 mt-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors disabled:bg-gray-600 disabled:opacity-50">
                            Confirm & Open
                        </button>
                        <button onClick={onClose} className={`w-full p-2 rounded-lg hover:bg-white/10 text-sm transition-colors ${theme.textMuted}`}>
                            Cancel
                        </button>
                    </>
                 ) : (
                    <div className="text-center py-8 space-y-3">
                        <p className="text-5xl">✅</p>
                        <h3 className="text-xl font-bold">Account Opened!</h3>
                        <p className={theme.textMuted}>
                            Your new {details.title} account is ready. You deposited ${parseFloat(amount).toFixed(2)}.
                        </p>
                    </div>
                 )}
            </div>
        </div>
    );
};
