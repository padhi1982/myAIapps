import React from 'react';
import { View, VibeTheme } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { OracleIcon } from './icons/CoachIcon';
import { DealsIcon } from './icons/DealsIcon';
import { LogoIcon } from './icons/LogoIcon';
import { UsersIcon } from './icons/UsersIcon';
import { StacksIcon } from './icons/StacksIcon';

interface SideNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
  theme: VibeTheme;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactElement<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
  theme: VibeTheme;
}> = ({ label, icon, isActive, onClick, theme }) => {
  const activeClasses = `${theme.primary} ${theme.accent} font-bold`;
  const inactiveClasses = `${theme.textMuted} hover:bg-white/10 hover:${theme.text}`;

  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-4 w-full p-3 rounded-lg transition-colors duration-200 ${
        isActive ? activeClasses : inactiveClasses
      }`}
    >
      {React.cloneElement(icon, { className: 'w-6 h-6' })}
      <span className="font-semibold">{label}</span>
    </button>
  );
};

export const SideNav: React.FC<SideNavProps> = ({ activeView, setActiveView, theme }) => {
  const navItems = [
    { view: 'dashboard' as View, label: 'Homebase', icon: <HomeIcon /> },
    { view: 'playlists' as View, label: 'Stacks', icon: <StacksIcon /> },
    { view: 'oracle' as View, label: 'Oracle', icon: <OracleIcon /> },
    { view: 'social' as View, label: 'The Circle', icon: <UsersIcon /> },
    { view: 'deals' as View, label: 'The Drop', icon: <DealsIcon /> },
  ];

  return (
    <nav className="hidden md:flex flex-col w-64 p-4 space-y-8 bg-black/30 border-r border-white/10 shrink-0">
        <div className="flex items-center space-x-3 px-2">
            <LogoIcon className="w-8 h-8 text-white"/>
            <h1 className="font-black text-2xl text-white">bread</h1>
        </div>

      <div className="flex-grow space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.view}
            label={item.label}
            icon={item.icon}
            isActive={activeView === item.view}
            onClick={() => setActiveView(item.view)}
            theme={theme}
          />
        ))}
      </div>

      <div className={`p-4 rounded-lg text-xs ${theme.secondary} ${theme.textMuted}`}>
        <p className={`font-bold mb-1 ${theme.text}`}>Your Financial Aura</p>
        <p>Bread analyzes your spending to create a personalized banking experience that matches your vibe. Save smarter, spend wiser.</p>
      </div>
    </nav>
  );
};