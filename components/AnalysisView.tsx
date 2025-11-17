import React from 'react';
import { CareerAnalysis, RecommendedItem, CareerPath } from '../types';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { ArrowTrendingUpIcon } from './icons/ArrowTrendingUpIcon';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';

interface AnalysisViewProps {
  analysis: CareerAnalysis | null;
  isLoading: boolean;
  error: string | null;
  onStartOver: () => void;
}

const SkeletonLoader: React.FC = () => (
  <div className="space-y-8 animate-pulse">
    <div className="space-y-4">
      <div className="h-6 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-1/4"></div>
      <div className="h-4 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-full"></div>
      <div className="h-4 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-5/6"></div>
    </div>
    <div className="space-y-4">
      <div className="h-6 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-1/3"></div>
      <div className="h-4 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-full"></div>
      <div className="h-4 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-full"></div>
      <div className="h-4 bg-cosmic-latte/20 dark:bg-eerie-black/20 rounded w-3/4"></div>
    </div>
  </div>
);

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-eerie-black/5 dark:bg-cosmic-latte/5 p-6 rounded-xl border border-eerie-black/10 dark:border-cosmic-latte/10">
    <div className="flex items-center text-maximum-yellow mb-4">
      {icon}
      <h3 className="text-xl font-bold text-eerie-black dark:text-cosmic-latte ml-3">{title}</h3>
    </div>
    {children}
  </div>
);

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, isLoading, error, onStartOver }) => {

  const renderContent = () => {
    if (isLoading) {
      return <SkeletonLoader />;
    }

    if (error) {
       return (
        <div className="text-center p-4">
            <h3 className="text-2xl font-bold text-red-500 dark:text-red-400 mb-4">Analysis Failed</h3>
            <p className="text-eerie-black dark:text-cosmic-latte mb-6">{error}</p>
        </div>
      );
    }
    
    if (!analysis) {
       return <p className="text-center p-4">No analysis data available. Please start over.</p>;
    }

    return (
      <div className="space-y-6">
        <Section title="Professional Summary" icon={<BriefcaseIcon className="w-7 h-7" />}>
          <p className="leading-relaxed">{analysis.summary}</p>
        </Section>

        <div className="grid md:grid-cols-2 gap-6">
          <Section title="Skill Strengths" icon={<ChartBarIcon className="w-7 h-7" />}>
            <ul className="space-y-2">
              {analysis.skillStrengths.map((skill, index) => (
                <li key={index} className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-japanese-laurel flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  {skill}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Skill Gaps" icon={<ChartBarIcon className="w-7 h-7" />}>
            <ul className="space-y-2">
              {analysis.skillGaps.map((gap, index) => (
                <li key={index} className="flex items-center">
                   <svg className="w-4 h-4 mr-2 text-maximum-yellow flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                  {gap}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title="Recommended Career Paths" icon={<ArrowTrendingUpIcon className="w-7 h-7" />}>
          <div className="space-y-6">
            {analysis.recommendedCareerPaths.map((path: CareerPath, index: number) => (
              <div key={index} className="p-4 bg-eerie-black/5 dark:bg-cosmic-latte/5 rounded-lg border border-eerie-black/10 dark:border-cosmic-latte/10">
                <h4 className="font-bold text-lg text-eerie-black dark:text-cosmic-latte">{path.title}</h4>
                <p className="opacity-80 mt-1 mb-3 text-sm">{path.description}</p>
                <div className="flex flex-wrap gap-2">
                  {path.suggested_roles.map((role, rIndex) => (
                    <span key={rIndex} className="px-2.5 py-1 text-xs font-medium text-eerie-black bg-maximum-yellow/50 rounded-full">{role}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
        
        <Section title="Recommended Certifications" icon={<AcademicCapIcon className="w-7 h-7" />}>
          <div className="space-y-4">
            {analysis.recommendedCertifications.map((cert: RecommendedItem, index: number) => (
              <div key={index}>
                <h4 className="font-semibold text-eerie-black dark:text-cosmic-latte">{cert.name}</h4>
                <p className="opacity-80 text-sm">{cert.reason}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div className="w-full max-w-4xl p-6 md:p-8 rounded-2xl bg-cosmic-latte dark:bg-eerie-black border border-eerie-black/10 dark:border-cosmic-latte/10 shadow-2xl overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold">
                {isLoading ? 'Analyzing...' : 'AI-Powered Analysis'}
            </h2>
             <button
              onClick={onStartOver}
              className="bg-maximum-yellow text-eerie-black font-bold py-2 px-4 rounded-lg hover:bg-japanese-laurel hover:text-cosmic-latte transition-all duration-200 text-sm"
            >
              Start Over
            </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default AnalysisView;