
import React from 'react';
import { BananaIcon } from './icons';

interface HeaderProps {
    onReset: () => void;
    showReset: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, showReset }) => {
  return (
    <header className="flex justify-between items-center py-4 border-b border-brand-border">
      <div className="flex items-center gap-3">
        <BananaIcon className="w-8 h-8 text-brand-yellow" />
        <h1 className="text-2xl font-bold text-brand-text tracking-tight">
          Nano Banana Playground
        </h1>
      </div>
      {showReset && (
         <button 
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium text-brand-text-secondary bg-brand-surface border border-brand-border rounded-lg hover:bg-brand-border transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
            Start Over
        </button>
      )}
    </header>
  );
};
