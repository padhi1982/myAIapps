import React, { useState, useCallback, useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { VibeTheme } from '../types';

interface FinancialPlannerGraphProps {
  data: { category: string; value: number }[];
  theme: VibeTheme;
}

export const FinancialPlannerGraph: React.FC<FinancialPlannerGraphProps> = ({ data, theme }) => {
  const [activeCategories, setActiveCategories] = useState<string[]>(() => data.map(d => d.category));

  const handleCategoryClick = useCallback((category: string) => {
    setActiveCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  }, []);

  const displayedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      value: activeCategories.includes(item.category) ? item.value : 0,
    }));
  }, [data, activeCategories]);

  const maxVal = useMemo(() => Math.max(...data.map(d => d.value)), [data]);

  const CustomizedAngleTick = (props: any) => {
    const { x, y, textAnchor, payload, ...rest } = props;
    const category = payload.value;
    const isActive = activeCategories.includes(category);

    return (
        <text
            {...rest}
            x={x}
            y={y}
            textAnchor={textAnchor}
            fill={isActive ? theme.textColorMuted : 'rgba(255, 255, 255, 0.4)'}
            fontSize={12}
            onClick={() => handleCategoryClick(category)}
            style={{ cursor: 'pointer', userSelect: 'none', transition: 'fill 0.3s' }}
        >
            {category}
        </text>
    );
  };

  return (
    <div className={`p-4 rounded-2xl ${theme.primary} ${theme.text}`}>
      <h3 className="text-lg font-bold mb-4">Financial Vibe Check</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          {/* FIX: The `animationDuration` prop is not valid on `RadarChart`. It has been moved to the `Radar` component to fix the type error. */}
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={displayedData}>
            <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
            <PolarAngleAxis dataKey="category" tick={<CustomizedAngleTick />} />
            <PolarRadiusAxis angle={30} domain={[0, maxVal + 100]} tick={false} axisLine={false} />
            <Radar name="Spending" dataKey="value" stroke={theme.chart.stroke} fill={theme.chart.stroke} fillOpacity={0.6} animationDuration={300} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};