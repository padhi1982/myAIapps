
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { VibeTheme } from '../types';

interface VibeGraphProps {
  data: any[];
  theme: VibeTheme;
}

export const VibeGraph: React.FC<VibeGraphProps> = ({ data, theme }) => {
  const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-2 rounded-lg shadow-lg ${theme.primary} border border-white/20`}>
          <p className="label font-bold">{`${label}`}</p>
          <p className={`${theme.accent}`}>{`Savings : $${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className={`p-4 rounded-2xl ${theme.primary} ${theme.text}`}>
      <h3 className="text-lg font-bold mb-4">Savings Graph</h3>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <defs>
                <linearGradient id="calmGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="hustleGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="glowUpGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f472b6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f472b6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="chillGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5eead4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#5eead4" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <XAxis dataKey="name" tick={{ fill: theme.textColorMuted, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: theme.textColorMuted, fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.1)' }}/>
            <Area type="monotone" dataKey="savings" stroke={theme.chart.stroke} fill={theme.chart.fill} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};