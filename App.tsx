import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import InputView from './components/InputView';
import AnalysisView from './components/AnalysisView';
import { analyzeCareerProfile } from './services/geminiService';
import type { CareerAnalysis } from './types';

type View = 'input' | 'analysis';
export type Theme = 'light' | 'dark';

function App() {
  const [analysis, setAnalysis] = useState<CareerAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>('input');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('bg-cosmic-latte', 'text-eerie-black');
      document.body.classList.add('bg-eerie-black', 'text-cosmic-latte');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-eerie-black', 'text-cosmic-latte');
      document.body.classList.add('bg-cosmic-latte', 'text-eerie-black');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleAnalyze = useCallback(async (profileText: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    setCurrentView('analysis'); // Switch view immediately to show loading state
    try {
      const result = await analyzeCareerProfile(profileText);
      setAnalysis(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
      // If there's an error, we stay on the analysis view to show it
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleStartOver = () => {
    setAnalysis(null);
    setError(null);
    setCurrentView('input');
  }

  return (
    <div className="flex flex-col h-screen font-sans">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-opacity duration-500">
        <div className="w-full max-w-7xl mx-auto h-full">
          {currentView === 'input' && (
             <InputView onAnalyze={handleAnalyze} isLoading={isLoading} error={error} />
          )}
          {currentView === 'analysis' && (
            <AnalysisView analysis={analysis} isLoading={isLoading} error={error} onStartOver={handleStartOver} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;