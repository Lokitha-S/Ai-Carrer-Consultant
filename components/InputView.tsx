import React, { useState, useCallback, useRef } from 'react';
import { InputType } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface InputViewProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

const InputView: React.FC<InputViewProps> = ({ onAnalyze, isLoading, error }) => {
  const [inputType, setInputType] = useState<InputType>(InputType.PROFILE);
  const [profileText, setProfileText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setProfileText(text);
      };
      reader.onerror = () => {
        setFileName('Error reading file');
        setProfileText('');
      }
      reader.readAsText(file);
    }
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onAnalyze(profileText);
  };

  const activeTabClass = "bg-maximum-yellow text-eerie-black";
  const inactiveTabClass = "bg-eerie-black/20 dark:bg-cosmic-latte/10 text-eerie-black/60 dark:text-cosmic-latte/60 hover:bg-eerie-black/30 dark:hover:bg-cosmic-latte/20";

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          AI <span className="text-maximum-yellow">Career Consultant</span>
        </h2>
        <p className="mt-3 text-lg text-eerie-black/80 dark:text-cosmic-latte/80 max-w-2xl mx-auto">
          Get instant, data-driven career insights by analyzing your professional profile with generative AI.
        </p>
      </div>

      <div className="w-full max-w-3xl bg-cosmic-latte dark:bg-eerie-black border border-eerie-black/10 dark:border-cosmic-latte/10 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col">
        <div className="mb-6">
          <div className="flex bg-eerie-black/10 dark:bg-cosmic-latte/5 rounded-lg p-1 space-x-1">
            <button
              onClick={() => setInputType(InputType.PROFILE)}
              className={`w-full py-2.5 text-sm font-medium leading-5 rounded-lg transition-colors duration-150 ${inputType === InputType.PROFILE ? activeTabClass : inactiveTabClass}`}
            >
              Paste Profile
            </button>
            <button
              onClick={() => setInputType(InputType.RESUME)}
              className={`w-full py-2.5 text-sm font-medium leading-5 rounded-lg transition-colors duration-150 ${inputType === InputType.RESUME ? activeTabClass : inactiveTabClass}`}
            >
              Upload Résumé
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
          <div className="flex-grow h-64 md:h-80">
            {inputType === InputType.PROFILE ? (
              <textarea
                value={profileText}
                onChange={(e) => setProfileText(e.target.value)}
                placeholder="Paste your full LinkedIn profile or résumé text here..."
                className="w-full h-full p-4 bg-eerie-black/5 dark:bg-cosmic-latte/5 border-2 border-eerie-black/20 dark:border-cosmic-latte/20 rounded-lg focus:ring-2 focus:ring-japanese-laurel focus:border-japanese-laurel transition-colors duration-200 resize-none placeholder-eerie-black/60 dark:placeholder-cosmic-latte/60"
                disabled={isLoading}
              />
            ) : (
              <div
                className="w-full h-full p-4 flex flex-col justify-center items-center bg-eerie-black/5 dark:bg-cosmic-latte/5 border-2 border-dashed border-eerie-black/20 dark:border-cosmic-latte/20 rounded-lg hover:border-maximum-yellow hover:text-maximum-yellow transition-colors duration-200 cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".txt,.md"
                  disabled={isLoading}
                />
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="font-semibold text-center">{fileName ? fileName : 'Click to upload résumé'}</p>
                <p className="text-xs opacity-70 mt-1">.txt files recommended</p>
              </div>
            )}
          </div>
          
          {error && <p className="text-red-500 dark:text-red-400 mt-4 text-sm">{error}</p>}
          
          <button
            type="submit"
            disabled={isLoading || !profileText}
            className="w-full mt-6 flex items-center justify-center bg-maximum-yellow text-eerie-black font-bold py-3 px-4 rounded-lg hover:opacity-90 disabled:bg-eerie-black/40 dark:disabled:bg-cosmic-latte/40 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100"
          >
            {isLoading ? <LoadingSpinner /> : 'Analyze My Career'}
          </button>
        </form>
      </div>
      <footer className="text-center mt-8 text-eerie-black/60 dark:text-cosmic-latte/60 text-sm">
          <p>&copy; {new Date().getFullYear()} 4u Career Consultant. Powered by Google Gemini.</p>
        </footer>
    </div>
  );
};

export default InputView;