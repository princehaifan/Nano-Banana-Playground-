
import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { Editor } from './components/Editor';
import { editImage } from './services/geminiService';
import type { EditedImageResult } from './types';

function App() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImageResult, setEditedImageResult] = useState<EditedImageResult | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageDataUrl: string) => {
    setOriginalImage(imageDataUrl);
    setEditedImageResult(null);
    setError(null);
    setPrompt('');
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt) {
      setError('Please upload an image and enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImageResult(null);

    try {
      const result = await editImage(originalImage, prompt);
      if (result.newImageBase64) {
        setEditedImageResult(result);
      } else {
        setError(result.text || "The AI did not return an image and provided no explanation.");
        setEditedImageResult(null);
      }
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setOriginalImage(null);
    setEditedImageResult(null);
    setError(null);
    setPrompt('');
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <Header onReset={handleReset} showReset={!!originalImage} />
        <main className="mt-8">
          {!originalImage ? (
            <ImageUploader onImageUpload={handleImageUpload} />
          ) : (
            <Editor
              originalImage={originalImage}
              editedImageResult={editedImageResult}
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              error={error}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;