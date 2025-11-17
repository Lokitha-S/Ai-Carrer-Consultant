
import React from 'react';

export const BriefcaseIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 0 1-2.25 2.25H5.92a2.25 2.25 0 0 1-2.25-2.25v-4.07a2.25 2.25 0 0 1 .95-1.78L3 10.51v-1.76a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 8.75v1.76l-.95 1.86a2.25 2.25 0 0 1 .95 1.78Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.25h.008v.008H18v-.008Zm-3.008 0h.008v.008h-.008v-.008Zm-3.008 0h.008v.008h-.008v-.008Zm-3.008 0h.008v.008h-.008v-.008Z" />
  </svg>
);
