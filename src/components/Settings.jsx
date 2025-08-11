import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useGame } from "../hooks/GameContext.jsx"

export default function Settings({ pomodoroDuration, setPomodoroDuration, breakDuration, setBreakDuration, longBreakDuration, setLongBreakDuration, dailyGoal, setDailyGoal, onClose }) {
  const { isPomodoro, skipBreak } = useGame();

  const handleSkipBreak = () => {
    skipBreak();
    onClose();
  };

  const renderSetting = (label, value, setValue) => (
    <div className="flex justify-between items-center py-2">
      <label className="text-light-text dark:text-dark-text">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(parseInt(e.target.value) || 0)}
        className="w-20 p-1 text-center rounded-md border border-gray-300 dark:border-gray-600 bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-secondary"
      />
    </div>
  );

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
          <div className="fixed inset-0 bg-black bg-opacity-25" />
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-light-background dark:bg-dark-background p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title as="h3" className="text-2xl font-bold leading-6 text-light-text dark:text-dark-text mb-4">
                  Settings ⚙️
                </Dialog.Title>
                <div className="mt-2 space-y-4">
                  {renderSetting("Pomodoro Duration (min)", pomodoroDuration, setPomodoroDuration)}
                  {renderSetting("Short Break Duration (min)", breakDuration, setBreakDuration)}
                  {renderSetting("Long Break Duration (min)", longBreakDuration, setLongBreakDuration)}
                  {renderSetting("Daily Pomodoro Goal", dailyGoal, setDailyGoal)}
                </div>
                <div className="mt-6 flex justify-between">
                  {!isPomodoro && (
                    <button
                    type = "button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                      onClick={handleSkipBreak}
                      >
                      Skip Break
                    </button>
                  )}
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-light-secondary dark:bg-dark-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-light-primary dark:hover:bg-dark-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={onClose}
                  >
                    Close
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}