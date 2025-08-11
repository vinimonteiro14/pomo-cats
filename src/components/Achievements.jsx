import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useGame } from '../hooks/GameContext.jsx';

export default function Achievements({ unlockedAchievements, onClose }) {
  const { achievements } = useGame();
  return (
    <Transition appear show={true} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-3xl bg-light-background dark:bg-dark-background p-8 text-center relative align-middle shadow-2xl transition-all">
                <button onClick={onClose} className="absolute top-4 right-4 text-light-text dark:text-dark-text text-xl font-bold">
                  &times;
                </button>
                <Dialog.Title as="h2" className="text-3xl font-bold text-light-text dark:text-dark-text mb-6">
                  Achievements 🏆
                </Dialog.Title>

                <div className="grid grid-cols-1 gap-4">
                  {achievements.map((achievement) => {
                    const isUnlocked = unlockedAchievements.includes(achievement.id);
                    return (
                      <div
                        key={achievement.id}
                        className={`flex items-center p-4 rounded-xl shadow-md transition-colors
                                       ${isUnlocked
                                           ? 'bg-light-primary dark:bg-dark-secondary'
                                           : 'bg-gray-100 dark:bg-gray-800 opacity-50'}`}
                      >
                        <div className="text-4xl mr-4">{achievement.icon}</div>
                        <div className="text-left">
                          <h4 className={`font-bold text-lg ${isUnlocked ? 'text-light-text dark:text-dark-text' : 'text-gray-500 dark:text-gray-400'}`}>
                            {achievement.title}
                          </h4>
                          <p className={`text-sm ${isUnlocked ? 'text-light-text dark:text-dark-text' : 'text-gray-500 dark:text-gray-400'}`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}