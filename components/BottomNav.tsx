import React from 'react';
import { View, VibeTheme } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { OracleIcon } from './icons/CoachIcon';
import { DealsIcon } from './icons/DealsIcon';
import { UsersIcon } from './icons/UsersIcon';
import { StacksIcon } from './icons/StacksIcon';

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
  theme: VibeTheme;
}

const NavItem: React.FC<{
  label: string;
  // FIX: Use React.ReactElement for the icon prop to ensure it's a clonable element.
  // FIX: Specify that the icon element accepts a className prop for type safety with React.cloneElement.
  icon: React.ReactElement<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
  theme: VibeTheme;
}> = ({ label, icon, isActive, onClick, theme }) => {
  const activeClasses = `${theme.accent} font-bold`;
  const inactiveClasses = `${theme.textMuted} hover:${theme.text}`;

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center space-y-1 w-full transition-colors duration-300 ${
        isActive ? activeClasses : inactiveClasses
      }`}
    >
      {/* FIX: Removed unnecessary type assertion as the prop type is now correct. */}
      {React.cloneElement(icon, { className: 'w-6 h-6' })}
      <span className="text-xs tracking-tight">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, theme }) => {
  const navItems = [
    { view: 'dashboard' as View, label: 'Homebase', icon: <HomeIcon /> },
    { view: 'playlists' as View, label: 'Stacks', icon: <StacksIcon /> },
    { view: 'oracle' as View, label: 'Oracle', icon: <OracleIcon /> },
    { view: 'social' as View, label: 'The Circle', icon: <UsersIcon /> },
    { view: 'deals' as View, label: 'The Drop', icon: <DealsIcon /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/50 backdrop-blur-lg border-t border-white/10 z-50 md:hidden">
      <div className="max-w-md mx-auto h-full flex items-center justify-around px-2">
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
    </nav>
  );
};