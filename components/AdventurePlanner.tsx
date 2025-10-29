import React, { useState, useMemo } from 'react';
import { VibeTheme, Adventure, AdventureExpense } from '../types';
import { MOCK_ADVENTURES, MOCK_CONTACTS } from '../constants';
import { MapIcon } from './icons/MapIcon';

interface AdventurePlannerProps {
    theme: VibeTheme;
}

const AdventureDetailsModal: React.FC<{ adventure: Adventure, theme: VibeTheme, onClose: () => void, onUpdate: (updatedAdventure: Adventure) => void }> = ({ adventure, theme, onClose, onUpdate }) => {
    const [newExpenseDesc, setNewExpenseDesc] = useState('');
    const [newExpenseAmount, setNewExpenseAmount] = useState('');

    const totalSpent = useMemo(() => adventure.expenses.reduce((sum, exp) => sum + exp.amount, 0), [adventure.expenses]);
    const budgetRemaining = adventure.budget - totalSpent;
    const getParticipant = (id: string) => MOCK_CONTACTS.find(c => c.id === id);

    const handleAddExpense = () => {
        if (!newExpenseDesc || !newExpenseAmount) return;
        const newExpense: AdventureExpense = {
            id: `e${Date.now()}`,
            description: newExpenseDesc,
            amount: parseFloat(newExpenseAmount),
        };
        const updatedAdventure = { ...adventure, expenses: [...adventure.expenses, newExpense] };
        onUpdate(updatedAdventure);
        setNewExpenseDesc('');
        setNewExpenseAmount('');
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20`} onClick={e => e.stopPropagation()}>
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-2xl font-bold">{adventure.emoji} {adventure.title}</h3>
                        <p className={`${theme.textMuted}`}>Budget: ${adventure.budget.toFixed(2)}</p>
                    </div>
                    <button onClick={onClose} className={`text-2xl ${theme.textMuted}`}>&times;</button>
                </div>

                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span>Spent: ${totalSpent.toFixed(2)}</span>
                        <span className={budgetRemaining < 0 ? 'text-red-400' : ''}>Remaining: ${budgetRemaining.toFixed(2)}</span>
                    </div>
                    <div className={`w-full h-2.5 rounded-full ${theme.secondary}`}>
                        <div className="h-2.5 rounded-full bg-blue-500" style={{ width: `${Math.min(100, (totalSpent / adventure.budget) * 100)}%` }}></div>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-2">Participants</h4>
                    <div className="flex -space-x-2">
                        {adventure.participants.map(id => {
                            const p = getParticipant(id);
                            return p ? <img key={id} src={p.avatarUrl} title={p.name} className="w-8 h-8 rounded-full border-2 border-black" /> : null;
                        })}
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-2">Expenses</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                        {adventure.expenses.map(exp => (
                            <div key={exp.id} className={`p-2 rounded-lg flex justify-between items-center ${theme.primary}`}>
                                <p className="text-sm">{exp.description}</p>
                                <p className="font-semibold">${exp.amount.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="space-y-2 pt-2 border-t border-white/10">
                     <h4 className="font-bold text-sm">Add Expense</h4>
                    <div className="flex space-x-2">
                        <input type="text" placeholder="Description" value={newExpenseDesc} onChange={e => setNewExpenseDesc(e.target.value)} className={`flex-grow p-2 rounded-lg bg-white/10 border border-white/20 text-sm ${theme.text}`} />
                        <input type="number" placeholder="$0.00" value={newExpenseAmount} onChange={e => setNewExpenseAmount(e.target.value)} className={`w-24 p-2 rounded-lg bg-white/10 border border-white/20 text-sm ${theme.text}`} />
                    </div>
                     <button onClick={handleAddExpense} className="w-full p-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors">Add</button>
                </div>
            </div>
        </div>
    );
};

const CreateAdventureModal: React.FC<{ theme: VibeTheme, onClose: () => void, onCreate: (newAdventure: Adventure) => void }> = ({ theme, onClose, onCreate }) => {
    const [title, setTitle] = useState('');
    const [emoji, setEmoji] = useState('🎉');
    const [budget, setBudget] = useState('');
    const [participants, setParticipants] = useState<string[]>([]);
    
    const handleToggleParticipant = (id: string) => {
        setParticipants(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
    };

    const handleCreate = () => {
        if (!title || !budget) return;
        const newAdventure: Adventure = {
            id: `adv${Date.now()}`,
            title,
            emoji,
            budget: parseFloat(budget),
            participants,
            expenses: []
        };
        onCreate(newAdventure);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${theme.bg} ${theme.text} border border-white/20`} onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold">Create Squad Plan</h3>
                <div className="flex space-x-2">
                    <input type="text" value={emoji} onChange={e => setEmoji(e.target.value)} className={`w-16 p-2 rounded-lg bg-white/10 border border-white/20 text-2xl text-center ${theme.text}`} />
                    <input type="text" placeholder="Plan Title" value={title} onChange={e => setTitle(e.target.value)} className={`flex-grow p-2 rounded-lg bg-white/10 border border-white/20 ${theme.text}`} />
                </div>
                <input type="number" placeholder="Budget" value={budget} onChange={e => setBudget(e.target.value)} className={`w-full p-2 rounded-lg bg-white/10 border border-white/20 ${theme.text}`} />
                <div>
                    <p className={`text-sm mb-2 ${theme.textMuted}`}>Invite Contacts</p>
                    <div className="grid grid-cols-5 gap-2">
                        {MOCK_CONTACTS.map(c => (
                            <button key={c.id} onClick={() => handleToggleParticipant(c.id)} className="text-center">
                                <img src={c.avatarUrl} alt={c.name} className={`w-12 h-12 rounded-full mx-auto border-2 transition ${participants.includes(c.id) ? 'border-blue-500' : 'border-transparent'}`} />
                                <p className={`text-xs mt-1 truncate ${participants.includes(c.id) ? 'font-bold' : theme.textMuted}`}>{c.name}</p>
                            </button>
                        ))}
                    </div>
                </div>
                <button onClick={handleCreate} className="w-full p-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold transition-colors">Create</button>
            </div>
        </div>
    );
};

const AdventureCard: React.FC<{ adventure: Adventure, theme: VibeTheme, onClick: () => void }> = ({ adventure, theme, onClick }) => {
    const totalSpent = useMemo(() => adventure.expenses.reduce((sum, exp) => sum + exp.amount, 0), [adventure.expenses]);
    const progressPercentage = (totalSpent / adventure.budget) * 100;
    const getParticipant = (id: string) => MOCK_CONTACTS.find(c => c.id === id);

    return (
        <button onClick={onClick} className={`p-4 rounded-2xl ${theme.primary} flex flex-col space-y-3 text-left w-full`}>
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold">{adventure.emoji} {adventure.title}</h4>
                    <p className={`text-sm ${theme.textMuted}`}>Budget: ${adventure.budget}</p>
                </div>
                <div className="flex -space-x-2">
                    {adventure.participants.slice(0, 3).map(id => {
                        const p = getParticipant(id);
                        return p ? <img key={id} src={p.avatarUrl} className="w-6 h-6 rounded-full border-2 border-black" /> : null;
                    })}
                </div>
            </div>
            <div>
                <div className="flex justify-between text-xs mb-1">
                    <span className={`${theme.textMuted}`}>${totalSpent.toLocaleString()} spent</span>
                </div>
                <div className={`w-full h-1.5 rounded-full ${theme.secondary}`}>
                    <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>
        </button>
    );
};

export const AdventurePlanner: React.FC<AdventurePlannerProps> = ({ theme }) => {
    const [adventures, setAdventures] = useState(MOCK_ADVENTURES);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [viewingAdventure, setViewingAdventure] = useState<Adventure | null>(null);
    
    const handleCreateAdventure = (newAdventure: Adventure) => {
        setAdventures(prev => [newAdventure, ...prev]);
    };
    
    const handleUpdateAdventure = (updatedAdventure: Adventure) => {
        setAdventures(prev => prev.map(adv => adv.id === updatedAdventure.id ? updatedAdventure : adv));
        setViewingAdventure(updatedAdventure);
    };

    return (
        <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
                <div className="flex items-center space-x-2">
                    <MapIcon className="w-6 h-6" />
                    <h3 className="text-lg font-bold">Squad Plans</h3>
                </div>
                <button onClick={() => setIsCreateModalOpen(true)} className={`px-3 py-1 text-xs font-semibold rounded-full bg-white/10 hover:bg-white/20 transition-colors ${theme.text}`}>+ Create New</button>
            </div>
            <div className="space-y-3">
                {adventures.map(adv => <AdventureCard key={adv.id} adventure={adv} theme={theme} onClick={() => setViewingAdventure(adv)} />)}
            </div>
            {isCreateModalOpen && <CreateAdventureModal theme={theme} onClose={() => setIsCreateModalOpen(false)} onCreate={handleCreateAdventure} />}
            {viewingAdventure && <AdventureDetailsModal adventure={viewingAdventure} theme={theme} onClose={() => setViewingAdventure(null)} onUpdate={handleUpdateAdventure} />}
        </div>
    );
};