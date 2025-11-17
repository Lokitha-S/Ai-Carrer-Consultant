import React from 'react';
import { Theme } from '../App';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="w-full p-4 sm:p-6 flex justify-center items-center relative text-eerie-black dark:text-cosmic-latte">
      <h1 className="text-6xl font-black tracking-tighter text-maximum-yellow">
        4u
      </h1>
      <div className="absolute top-1/2 right-4 sm:right-6 -translate-y-1/2">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
};

export default Header;