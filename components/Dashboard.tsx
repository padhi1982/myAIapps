import React, { useState } from 'react';
import { User, VibeTheme, Transaction, Playlist, Bill, Contact, CardDeal } from '../types';
import { MOCK_CHART_DATA, MOCK_FINANCIAL_PLANNER_DATA, MOCK_PLAYLISTS, MOCK_BILLS, MOCK_CONTACTS, MOCK_CARD_DEALS, MOCK_ADVENTURES } from '../constants';
import { VibeGraph } from './VibeGraph';
import { TransferIcon } from './icons/TransferIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { DailyDrop } from './DailyDrop';
import { FinancialPlannerGraph } from './FinancialPlannerGraph';
import { BankerTouch } from './BankerTouch';
import { AdventureSummary } from './AdventureSummary';


interface DashboardProps {
  user: User;
  theme: VibeTheme;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const AccountCard: React.FC<{ title: string, amount: number, theme: VibeTheme }> = ({ title, amount, theme }) => (
  <div className={`p-4 rounded-xl flex-1 ${theme.secondary}`}>
    <p className={`text-sm ${theme.textMuted}`}>{title}</p>
    <p className="text-2xl font-bold">${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
  </div>
);

const TransactionRow: React.FC<{ transaction: Transaction, theme: VibeTheme }> = ({ transaction, theme }) => (
    <div className={`p-3 rounded-lg flex justify-between items-center ${theme.primary}`}>
        <div className="flex items-center space-x-3">
            <span className="text-2xl">{transaction.icon}</span>
            <div>
                <p className="font-semibold">{transaction.merchant}</p>
                <p className={`text-xs ${theme.textMuted}`}>{transaction.date}</p>
            </div>
        </div>
        <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-400' : ''}`}>
          {transaction.amount > 0 ? '+' : ''}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
    </div>
);

const GoalPrompt: React.FC<{ playlist: Playlist, theme: VibeTheme, onTransfer: (amount: number) => void }> = ({ playlist, theme, onTransfer }) => {
    const amountNeeded = playlist.goal - playlist.progress;
    const suggestionAmount = Math.min(50, amountNeeded);

    if (amountNeeded <= 0) return null;

    return (
        <div className={`p-4 rounded-2xl ${theme.primary} space-y-3`}>
            <div className="flex items-center space-x-3">
                <span className="text-3xl">{playlist.emoji}</span>
                <div>
                    <h4 className="font-bold">Almost there!</h4>
                    <p className={`text-sm ${theme.textMuted}`}>You're so close to your "{playlist.title}" goal.</p>
                </div>
            </div>
            <button 
                onClick={() => onTransfer(suggestionAmount)}
                className={`w-full text-left p-3 rounded-lg flex justify-between items-center transition-colors duration-200 ${theme.secondary} hover:bg-white/10`}>
                <div>
                    <p className="font-semibold">Save another ${suggestionAmount}?</p>
                    <p className={`text-xs ${theme.textMuted}`}>One step closer to your goal!</p>
                </div>
                <ArrowRightIcon className="w-5 h-5" />
            </button>
        </div>
    );
};

const PayTransfer: React.FC<{ theme: VibeTheme, user: User, setUser: React.Dispatch<React.SetStateAction<User>>, onClose: () => void }> = ({ theme, user, setUser, onClose }) => {
    const [mode, setMode] = useState<'pay' | 'transfer'>('pay');
    const [amount, setAmount] = useState('');
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleAction = () => {
        setError(null);
        const transferAmount = parseFloat(amount);
        
        if (isNaN(transferAmount) || transferAmount <= 0) {
            setError('Please enter a valid amount.');
            return;
        }

        if (transferAmount > user.accounts.checking) {
            setError('Insufficient funds.');
            return;
        }

        if (mode === 'pay' && selectedContact) {
            const newTransaction: Transaction = {
                id: String(Date.now()),
                icon: '👋',
                merchant: `Payment to ${selectedContact.name}`,
                category: 'Payment',
                date: 'Today',
                amount: -transferAmount,
            };
            setUser(prev => ({
                ...prev,
                accounts: { ...prev.accounts, checking: prev.accounts.checking - transferAmount },
                transactions: [newTransaction, ...prev.transactions],
            }));
            setSuccessMessage(`You successfully paid ${selectedContact.name} $${transferAmount.toFixed(2)}!`);
        } else if (mode === 'transfer') {
            const newTransaction: Transaction = {
                id: String(Date.now()),
                icon: '💸',
                merchant: 'Transfer to Savings',
                category: 'Transfer',
                date: 'Today',
                amount: -transferAmount,
            };
            setUser(prev => ({
                ...prev,
                accounts: {
                    checking: prev.accounts.checking - transferAmount,
                    savings: prev.accounts.savings + transferAmount,
                },
                transactions: [newTransaction, ...prev.transactions],
            }));
            setSuccessMessage(`Transferred $${transferAmount.toFixed(2)} to Savings. The stars have aligned!`);
        } else {
            return;
        }

        setIsSuccess(true);
        setTimeout(onClose, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20`}>
                {!isSuccess ? (
                    <>
                        <div className={`flex p-1 rounded-full ${theme.secondary}`}>
                            <button onClick={() => setMode('pay')} className={`flex-1 p-2 text-sm font-bold rounded-full transition ${mode === 'pay' ? 'bg-blue-600' : 'bg-white/5 hover:bg-white/10'}`}>Pay Contact</button>
                            <button onClick={() => setMode('transfer')} className={`flex-1 p-2 text-sm font-bold rounded-full transition ${mode === 'transfer' ? 'bg-blue-600' : 'bg-white/5 hover:bg-white/10'}`}>Transfer</button>
                        </div>
                        {mode === 'pay' ? (
                            <div>
                                <p className="text-sm font-medium mb-2">Select Contact</p>
                                <div className="grid grid-cols-4 gap-2 mb-4">
                                    {MOCK_CONTACTS.map(c => (
                                        <button key={c.id} onClick={() => setSelectedContact(c)} className="text-center">
                                            <img src={c.avatarUrl} alt={c.name} className={`w-12 h-12 rounded-full mx-auto border-2 transition ${selectedContact?.id === c.id ? 'border-blue-500' : 'border-transparent'}`} />
                                            <p className={`text-xs mt-1 truncate ${selectedContact?.id === c.id ? 'font-bold' : theme.textMuted}`}>{c.name}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : <h3 className="text-lg font-bold text-center pt-2">Transfer to Savings</h3>}
                        
                        <div className="relative">
                            <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${theme.textMuted}`}>$</span>
                            <input type="number" value={amount} onChange={(e) => { setAmount(e.target.value); setError(null); }} placeholder="0.00" className={`w-full p-3 pl-8 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 transition ${theme.accent.replace('text-', 'focus:ring-')} text-2xl font-bold ${theme.text} ${theme.textMuted.split('/')[0].replace('text-', 'placeholder:text-')}`} />
                        </div>
                        {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
                        <p className={`text-xs ${theme.textMuted}`}>From Checking: ${user.accounts.checking.toLocaleString()}</p>
                        
                        <button onClick={handleAction} disabled={!amount || (mode === 'pay' && !selectedContact)} className="w-full p-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed">
                            Confirm
                        </button>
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


const UpcomingBills: React.FC<{ bills: Bill[], theme: VibeTheme }> = ({ bills, theme }) => (
    <div>
        <h3 className="text-lg font-bold mb-2">Heads Up</h3>
        <div className="space-y-3">
            {bills.map(bill => (
                <div key={bill.id} className={`p-3 rounded-lg flex justify-between items-center ${theme.primary}`}>
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">{bill.icon}</span>
                        <div>
                            <p className="font-semibold">{bill.merchant}</p>
                            <p className={`text-xs ${theme.textMuted}`}>{bill.dueDate}</p>
                        </div>
                    </div>
                    <p className="font-semibold">${bill.amount.toFixed(2)}</p>
                </div>
            ))}
        </div>
    </div>
);


export const Dashboard: React.FC<DashboardProps> = ({ user, theme, setUser }) => {
    const [isPayTransferOpen, setIsPayTransferOpen] = useState(false);
    const [hasClaimedDailyDrop, setHasClaimedDailyDrop] = useState(false);

    const handlePromptTransfer = (amount: number) => {
        const newTransaction: Transaction = {
            id: String(Date.now()),
            icon: '💸',
            merchant: 'Transfer to Savings',
            category: 'Transfer',
            date: 'Today',
            amount: -amount,
        };

        setUser(prevUser => ({
            ...prevUser,
            accounts: {
                checking: prevUser.accounts.checking - amount,
                savings: prevUser.accounts.savings + amount,
            },
            transactions: [newTransaction, ...prevUser.transactions],
        }));
    };
    
    const handleClaimDailyDrop = () => {
        const xpReward = 150;
        setUser(prevUser => {
            const newXp = prevUser.xp + xpReward;
            const xpForNextLevel = prevUser.level * 500;
            if (newXp >= xpForNextLevel) {
                return { ...prevUser, xp: newXp - xpForNextLevel, level: prevUser.level + 1 };
            }
            return { ...prevUser, xp: newXp };
        });
        setHasClaimedDailyDrop(true);
    };

    const playlistToPrompt = MOCK_PLAYLISTS.find(p => p.goal - p.progress > 0 && p.goal - p.progress <= 50);

  return (
    <>
    <div className={`p-4 md:px-6 space-y-6 lg:grid lg:grid-cols-5 lg:gap-6 lg:space-y-0 ${theme.text}`}>
      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2 flex-grow">
              <AccountCard title="Checking" amount={user.accounts.checking} theme={theme} />
              <AccountCard title="Savings" amount={user.accounts.savings} theme={theme} />
          </div>
          <button onClick={() => setIsPayTransferOpen(true)} className={`p-4 rounded-xl flex-shrink-0 ${theme.secondary} hover:bg-white/10 transition-colors`}>
              <TransferIcon className="w-6 h-6"/>
          </button>
        </div>

        <DailyDrop theme={theme} onClaim={handleClaimDailyDrop} hasClaimed={hasClaimedDailyDrop} />
        
        <UpcomingBills bills={MOCK_BILLS} theme={theme} />

        <AdventureSummary adventures={MOCK_ADVENTURES} theme={theme} />

        {playlistToPrompt && <GoalPrompt playlist={playlistToPrompt} theme={theme} onTransfer={handlePromptTransfer} />}

        <div>
          <h3 className="text-lg font-bold mb-2">Transactions</h3>
          <div className="space-y-3">
            {user.transactions.slice(0, 8).map(tx => <TransactionRow key={tx.id} transaction={tx} theme={theme} />)}
          </div>
        </div>
      </div>
      <div className="lg:col-span-2 space-y-6">
        <BankerTouch playlists={MOCK_PLAYLISTS} cardDeals={MOCK_CARD_DEALS} theme={theme} />
        <VibeGraph data={MOCK_CHART_DATA} theme={theme} />
        <FinancialPlannerGraph data={MOCK_FINANCIAL_PLANNER_DATA} theme={theme} />
      </div>

    </div>
    {isPayTransferOpen && <PayTransfer theme={theme} user={user} setUser={setUser} onClose={() => setIsPayTransferOpen(false)} />}
    </>
  );
};