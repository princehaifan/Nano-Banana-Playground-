import React, { useState } from 'react';
import type { EditedImageResult } from '../types';
import { PromptExplorer } from './PromptExplorer';
import { LoadingSpinner } from './LoadingSpinner';
import { SparklesIcon, DownloadIcon } from './icons';

interface EditorProps {
  originalImage: string;
  editedImageResult: EditedImageResult | null;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  error: string | null;
}

export const Editor: React.FC<EditorProps> = ({
  originalImage,
  editedImageResult,
  prompt,
  setPrompt,
  onGenerate,
  isLoading,
  error,
}) => {
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const displayImage = editedImageResult?.newImageBase64 || originalImage;

  const handleSelectPrompt = (selectedPrompt: string) => {
    setPrompt(selectedPrompt);
    setIsExplorerOpen(false);
  };

  const handleDownload = () => {
    if (!editedImageResult?.newImageBase64) return;
    const link = document.createElement('a');
    link.href = editedImageResult.newImageBase64;
    
    const mimeType = editedImageResult.newImageBase64.split(';')[0].split(':')[1];
    const extension = mimeType.split('/')[1] || 'png';

    link.download = `nano-banana-edit.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="relative w-full aspect-square bg-brand-surface rounded-lg overflow-hidden border border-brand-border flex items-center justify-center">
        <img src={displayImage} alt="Creative canvas" className="max-w-full max-h-full object-contain" />
        {isLoading && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10">
                <LoadingSpinner />
                <p className="text-brand-text mt-4 text-lg">Brewing some magic...</p>
                <p className="text-brand-text-secondary text-sm">This can take up to a minute.</p>
            </div>
        )}
      </div>
      <div className="flex flex-col">
        <div className="flex-grow">
            <h2 className="text-xl font-semibold text-brand-text">What would you like to create?</h2>
            <div className="relative mt-4">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Change the background to a futuristic city..."
                className="w-full h-48 p-4 bg-brand-surface border border-brand-border rounded-lg text-brand-text placeholder-brand-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none"
                disabled={isLoading}
            />
            <button
                onClick={() => setIsExplorerOpen(true)}
                className="absolute bottom-3 right-3 px-3 py-1 text-xs font-medium text-brand-text-secondary bg-brand-border rounded-md hover:bg-brand-primary hover:text-brand-bg transition-colors"
                disabled={isLoading}
                title="Prompt Explorer"
            >
                <SparklesIcon className="w-4 h-4" />
            </button>
            </div>
            
            {editedImageResult?.text && (
                 <div className="mt-4 p-4 bg-brand-surface border border-brand-border rounded-lg">
                    <h3 className="font-semibold text-sm text-brand-text">AI Response:</h3>
                    <p className="mt-2 text-sm text-brand-text-secondary">{editedImageResult.text}</p>
                </div>
            )}
            
            {error && (
                <div className="mt-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                    <p><span className="font-bold">Error:</span> {error}</p>
                </div>
            )}
        </div>
        
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={onGenerate}
            disabled={isLoading || !prompt}
            className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-brand-primary text-brand-bg font-bold rounded-lg transition-all duration-300 hover:bg-brand-primary-hover disabled:bg-brand-border disabled:text-brand-text-secondary disabled:cursor-not-allowed transform hover:scale-105"
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                Generating...
              </>
            ) : (
                <>
                <SparklesIcon className="w-5 h-5"/>
                 Generate
                </>
            )}
          </button>
          {editedImageResult && !isLoading && (
             <button
                onClick={handleDownload}
                className="flex-shrink-0 flex items-center justify-center gap-2 py-3 px-6 bg-brand-surface text-brand-text font-bold rounded-lg transition-colors border border-brand-border hover:bg-brand-border"
                title="Download Image"
            >
                <DownloadIcon className="w-5 h-5"/>
                Download
            </button>
          )}
        </div>

        <PromptExplorer
          isOpen={isExplorerOpen}
          onClose={() => setIsExplorerOpen(false)}
          onSelectPrompt={handleSelectPrompt}
        />
      </div>
    </div>
  );
};
