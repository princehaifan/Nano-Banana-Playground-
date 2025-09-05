
import React, { useState, Fragment } from 'react';
import { PROMPT_CATEGORIES } from '../constants';
import type { PromptCategory } from '../types';
import { ChevronDownIcon, CloseIcon } from './icons';

interface PromptExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (prompt: string) => void;
}

const CategoryItem: React.FC<{ category: PromptCategory; onSelectPrompt: (prompt: string) => void; }> = ({ category, onSelectPrompt }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="border-b border-brand-border">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-brand-text hover:bg-brand-surface/50 transition-colors"
            >
                <span>{category.name}</span>
                <ChevronDownIcon className={`w-5 h-5 transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
            {isExpanded && (
                <div className="p-4 bg-brand-surface/30">
                    <ul className="space-y-2">
                        {category.prompts.map((prompt, index) => (
                            <li key={index}>
                                <button
                                    onClick={() => onSelectPrompt(prompt.text)}
                                    className="w-full text-left p-3 text-sm text-brand-text-secondary rounded-md hover:bg-brand-primary hover:text-brand-bg transition-colors"
                                >
                                    {prompt.text}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export const PromptExplorer: React.FC<PromptExplorerProps> = ({ isOpen, onClose, onSelectPrompt }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center p-4"
        onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl max-h-[80vh] bg-brand-surface rounded-xl shadow-2xl flex flex-col overflow-hidden border border-brand-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-brand-border flex-shrink-0">
          <h2 className="text-lg font-bold text-brand-text">Prompt Explorer</h2>
          <button onClick={onClose} className="text-brand-text-secondary hover:text-brand-text transition-colors">
            <CloseIcon className="w-6 h-6"/>
          </button>
        </div>
        <div className="overflow-y-auto">
            {PROMPT_CATEGORIES.map(category => (
                <CategoryItem key={category.name} category={category} onSelectPrompt={onSelectPrompt} />
            ))}
        </div>
      </div>
    </div>
  );
};
