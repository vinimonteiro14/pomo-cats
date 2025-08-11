import React from 'react';
import { useGame } from '../hooks/GameContext';

export default function CatCollection({ unlockedCats, companionCat, selectCompanionCat }) {
  const currentCompanionId = companionCat ? companionCat.id : null;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">Your Cats 🐾</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {unlockedCats.length === 0 ? (
          <p className="col-span-full text-light-text dark:text-dark-text">You don't have any cats yet. Buy one from the shop!</p>
        ) : (
          unlockedCats.map((cat, index) => {
            if (!cat) return null;
            
            return (
              <div
                key={cat.id || index}
                onClick={() => selectCompanionCat(cat)}
                className={`p-4 rounded-xl shadow-soft dark:shadow-soft-dark cursor-pointer
                  transition-all duration-200 hover:scale-105 hover:shadow-soft-hover dark:hover:shadow-soft-dark-hover
                  ${currentCompanionId === cat.id ? 'border-4 border-light-primary dark:border-dark-secondary' : ''}
                  flex flex-col items-center text-center
                `}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-auto rounded-lg mb-2" />
                <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">{cat.name}</h3>
                {currentCompanionId === cat.id && (
                  <p
                    className="text-sm font-bold text-light-primary dark:text-dark-secondary"
                  >
                    Companion
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}