import React from 'react';
import { Link } from 'react-router-dom';
import { useGame } from '../hooks/GameContext.jsx';

export default function Navbar() {
  const {
    setShowAchievements,
    setShowSettings,
    toggleTheme,
    theme
  } = useGame();

  return (
    <nav className="flex justify-between items-center mb-6">
      <div className="flex gap-4">
        <Link
          to="/"
          className="text-light-text dark:text-dark-text text-sm font-semibold hover:underline"
        >
          Home
        </Link>
        <Link
          to="/store"
          className="text-light-text dark:text-dark-text text-sm font-semibold hover:underline"
        >
          Store
        </Link>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setShowSettings(true)}
          className="p-3 rounded-full text-light-text dark:text-dark-text text-lg shadow-soft dark:shadow-soft-dark transition-all duration-200 hover:shadow-soft-hover dark:hover:shadow-soft-dark-hover bg-light-background dark:bg-dark-background"
        >
          ⚙️
        </button>
        <button
          onClick={() => setShowAchievements(true)}
          className="p-3 rounded-full text-light-text dark:text-dark-text text-lg shadow-soft dark:shadow-soft-dark transition-all duration-200 hover:shadow-soft-hover dark:hover:shadow-soft-dark-hover bg-light-background dark:bg-dark-background"
        >
          🏆
        </button>
        <button
          onClick={toggleTheme}
          className="p-3 rounded-full text-light-text dark:text-dark-text text-lg shadow-soft dark:shadow-soft-dark transition-all duration-200 hover:shadow-soft-hover dark:hover:shadow-soft-dark-hover bg-light-background dark:bg-dark-background"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}