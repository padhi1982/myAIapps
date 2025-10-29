import React, { useMemo } from 'react';
import { VibeTheme, Adventure } from '../types';
import { MapIcon } from './icons/MapIcon';

interface AdventureSummaryProps {
    adventures: Adventure[];
    theme: VibeTheme;
}

export const AdventureSummary: React.FC<AdventureSummaryProps> = ({ adventures, theme }) => {
    // For this demo, we'll just show a summary of the first adventure.
    // In a real app, this could be the most active or most recent one.
    const adventure = adventures[0];

    const totalSpent = useMemo(() => {
        if (!adventure) return 0;
        return adventure.expenses.reduce((sum, exp) => sum + exp.amount, 0);
    }, [adventure]);
    
    if (!adventure) {
        return null; // Or show a prompt to create an adventure
    }
    
    const isOverBudget = totalSpent > adventure.budget;
    const progressPercentage = Math.min(100, (totalSpent / adventure.budget) * 100);

    return (
        <div>
            <h3 className="text-lg font-bold mb-2 flex items-center space-x-2">
                <MapIcon className="w-5 h-5" />
                <span>Squad Plans</span>
            </h3>
            <div className={`p-4 rounded-2xl ${theme.primary} space-y-3`}>
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold">{adventure.emoji} {adventure.title}</h4>
                        <p className={`text-sm ${theme.textMuted}`}>Budget: ${adventure.budget.toLocaleString()}</p>
                    </div>
                    {isOverBudget ? (
                        <div className="px-2 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold border border-red-500/30">
                            Over Budget
                        </div>
                    ) : (
                         <div className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold border border-green-500/30">
                            In Control
                        </div>
                    )}
                </div>
                <div>
                    <div className="flex justify-between text-xs mb-1">
                        <span className={`${theme.textMuted}`}>${totalSpent.toLocaleString()} spent</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${theme.secondary}`}>
                        <div 
                            className={`h-2 rounded-full ${isOverBudget ? 'bg-red-500' : 'bg-blue-500'}`} 
                            style={{ width: `${progressPercentage}%` }}>
                        </div>
                    </div>
                </div>
                 <p className={`text-sm text-center font-semibold pt-1 ${isOverBudget ? 'text-red-400' : 'text-green-400'}`}>
                    {isOverBudget 
                        ? `⚠️ You're running over budget!`
                        : `✅ Good job! You're in control.`
                    }
                </p>
            </div>
        </div>
    );
};