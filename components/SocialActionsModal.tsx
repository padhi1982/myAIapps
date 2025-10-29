import React, { useState, useMemo } from 'react';
import { VibeTheme, Contact, User, Transaction } from '../types';
import { MOCK_CONTACTS } from '../constants';
import { PaperAirplaneIcon, ArrowDownLeftIcon, UserGroupIcon } from './icons/SocialActionIcons';

interface SocialActionsModalProps {
    contact: Contact;
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>;
    theme: VibeTheme;
    onClose: () => void;
}

type Action = 'pay' | 'request' | 'split';

const ActionButton: React.FC<{
    // FIX: Specify that the icon element accepts a className prop for type safety with React.cloneElement.
    icon: React.ReactElement<{ className?: string }>,
    label: string,
    isActive: boolean,
    onClick: () => void,
    theme: VibeTheme
}> = ({ icon, label, isActive, onClick, theme }) => (
    <button
        onClick={onClick}
        className={`flex-1 flex flex-col items-center justify-center space-y-1.5 p-2 rounded-lg transition-colors duration-200 ${
            isActive ? `${theme.secondary} ${theme.accent}` : `${theme.textMuted} hover:bg-white/10`
        }`}
    >
        {React.cloneElement(icon, { className: 'w-6 h-6' })}
        <span className="text-xs font-semibold">{label}</span>
    </button>
);

export const SocialActionsModal: React.FC<SocialActionsModalProps> = ({ contact, user, setUser, theme, onClose }) => {
    const [action, setAction] = useState<Action>('pay');
    const [amount, setAmount] = useState('');
    const [splitWith, setSplitWith] = useState<string[]>([contact.id]);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const otherContacts = MOCK_CONTACTS.filter(c => c.id !== contact.id);

    const handleSplitContactToggle = (contactId: string) => {
        setSplitWith(prev => 
            prev.includes(contactId) ? prev.filter(id => id !== contactId) : [...prev, contactId]
        );
    };

    const splitAmount = useMemo(() => {
        const numericAmount = parseFloat(amount);
        if (!numericAmount || splitWith.length === 0) return 0;
        return numericAmount / (splitWith.length + 1); // +1 for the user themselves
    }, [amount, splitWith]);

    const handleConfirm = () => {
        setError(null);
        const numericAmount = parseFloat(amount);

        if (isNaN(numericAmount) || numericAmount <= 0) {
            setError('Please enter a valid amount.');
            return;
        }

        if (action === 'pay') {
            if (numericAmount > user.accounts.checking) {
                setError('Insufficient funds.');
                return;
            }
            const newTransaction: Transaction = {
                id: String(Date.now()),
                icon: '👋',
                merchant: `Payment to ${contact.name}`,
                category: 'Payment',
                date: 'Today',
                amount: -numericAmount,
            };
            setUser(prev => ({
                ...prev,
                accounts: { ...prev.accounts, checking: prev.accounts.checking - numericAmount },
                transactions: [newTransaction, ...prev.transactions],
            }));
            setSuccessMessage(`You successfully paid ${contact.name} $${numericAmount.toFixed(2)}!`);
        } else if (action === 'request') {
            setSuccessMessage(`You requested $${numericAmount.toFixed(2)} from ${contact.name}.`);
        } else if (action === 'split') {
            setSuccessMessage(`Split request for $${numericAmount.toFixed(2)} sent to ${splitWith.length} people.`);
        }

        setIsSuccess(true);
        setTimeout(() => {
            onClose();
        }, 2500);
    };

    const renderContent = () => {
        switch(action) {
            case 'pay':
            case 'request':
                return (
                    <div className="relative">
                        <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${theme.textMuted}`}>$</span>
                        <input type="number" value={amount} onChange={(e) => { setAmount(e.target.value); setError(null); }} placeholder="0.00" className={`w-full p-3 pl-8 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 transition ${theme.accent.replace('text-', 'focus:ring-')} text-2xl font-bold ${theme.text} ${theme.textMuted.split('/')[0].replace('text-', 'placeholder:text-')}`} />
                    </div>
                );
            case 'split':
                return (
                    <div>
                         <div className="relative mb-4">
                            <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${theme.textMuted}`}>$</span>
                            <input type="number" value={amount} onChange={(e) => { setAmount(e.target.value); setError(null); }} placeholder="Total Bill" className={`w-full p-3 pl-8 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 transition ${theme.accent.replace('text-', 'focus:ring-')} text-2xl font-bold ${theme.text} ${theme.textMuted.split('/')[0].replace('text-', 'placeholder:text-')}`} />
                        </div>
                        <p className={`text-sm mb-2 ${theme.textMuted}`}>Split with:</p>
                        <div className="flex space-x-3 overflow-x-auto pb-2 -mb-2">
                             {otherContacts.map(c => (
                                <button key={c.id} onClick={() => handleSplitContactToggle(c.id)} className="text-center shrink-0 w-14">
                                    <img src={c.avatarUrl} alt={c.name} className={`w-12 h-12 rounded-full mx-auto border-2 transition ${splitWith.includes(c.id) ? 'border-blue-500' : 'border-transparent'}`} />
                                    <p className={`text-xs mt-1 truncate ${splitWith.includes(c.id) ? 'font-bold' : theme.textMuted}`}>{c.name}</p>
                                </button>
                            ))}
                        </div>
                        {splitAmount > 0 && <p className={`text-center text-sm mt-3 ${theme.textMuted}`}>${splitAmount.toFixed(2)} per person</p>}
                    </div>
                );
        }
    }

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20`}>
                {!isSuccess ? (
                    <>
                        <div className="text-center space-y-2">
                            <img src={contact.avatarUrl} alt={contact.name} className="w-16 h-16 rounded-full mx-auto" />
                            <div>
                                <h3 className="text-lg font-bold">{contact.name}</h3>
                                <p className={`text-sm ${theme.textMuted}`}>{contact.handle}</p>
                            </div>
                        </div>

                        {contact.isZelleMember ? (
                            <>
                                <div className={`flex p-1 rounded-xl ${theme.primary} space-x-1`}>
                                    <ActionButton icon={<PaperAirplaneIcon />} label="Pay" isActive={action === 'pay'} onClick={() => setAction('pay')} theme={theme} />
                                    <ActionButton icon={<ArrowDownLeftIcon />} label="Request" isActive={action === 'request'} onClick={() => setAction('request')} theme={theme} />
                                    <ActionButton icon={<UserGroupIcon />} label="Split" isActive={action === 'split'} onClick={() => setAction('split')} theme={theme} />
                                </div>

                                <div className="py-2">
                                    {renderContent()}
                                </div>
                                
                                {error && <p className="text-xs text-red-400 -mt-2">{error}</p>}
                                {action === 'pay' && <p className={`text-xs ${theme.textMuted}`}>From Checking: ${user.accounts.checking.toLocaleString()}</p>}

                                <button onClick={handleConfirm} disabled={!amount} className="w-full p-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed">
                                    {action === 'pay' && 'Send Payment'}
                                    {action === 'request' && 'Send Request'}
                                    {action === 'split' && 'Split Bill'}
                                </button>
                            </>
                        ) : (
                            <div className={`p-4 rounded-lg text-center text-sm ${theme.secondary} ${theme.textMuted}`}>
                                <p>{contact.name} isn't set up to receive payments yet. You can still post on their feed!</p>
                            </div>
                        )}
                        
                        <button onClick={onClose} className={`w-full p-2 rounded-lg hover:bg-white/10 text-sm transition-colors ${theme.textMuted}`}>Cancel</button>
                    </>
                ) : (
                    <div className="text-center py-8 space-y-2">
                        <p className="text-4xl">✨</p>
                        <h3 className="text-xl font-bold">Success!</h3>
                        <p className={theme.textMuted}>{successMessage}</p>
                    </div>
                )}
            </div>
        </div>
    );
};