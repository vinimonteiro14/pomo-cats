import { useGame } from "../hooks/GameContext.jsx";
import { useState, useEffect } from "react";

const audio = new Audio("/sounds/bell.mp3");

export default function Timer() {
  const {
    time,
    isRunning,
    isPomodoro,
    pomodorosSinceLongBreak,
    currentTask,
    toggleTimer,
    resetTimer,
    completeTask,
    currentTaskId
  } = useGame();

  const minutes = Math.floor(time / 60);
  const seconds = String(time % 60).padStart(2, "0");

  const handleCompleteTaskManually = () => {
    resetTimer();
    completeTask(currentTaskId);
    alert(`Task "${currentTask.text}" completed manually.`);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-2xl font-bold text-light-text dark:text-dark-text">
        {isPomodoro
          ? "Pomodoro"
          : (pomodorosSinceLongBreak % 4 === 0 && pomodorosSinceLongBreak !== 0)
            ? "Long Break"
            : "Short Break"}
      </h3>
      
      <h2 className="text-6xl font-extrabold text-light-text dark:text-dark-text">
        {minutes}:{seconds}
      </h2>
      
      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className="bg-light-secondary dark:bg-dark-secondary hover:bg-light-primary text-white font-bold py-3 px-6 rounded-full shadow-lg transition-colors"
          disabled={!currentTask}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={resetTimer}
          className="bg-gray-200 hover:bg-gray-300 text-light-text font-bold py-3 px-6 rounded-full shadow-lg transition-colors dark:bg-dark-primary dark:hover:bg-dark-secondary dark:text-dark-text"
        >
          Reset
        </button>
      </div>
      
      {currentTask && isPomodoro && (
        <button
          onClick={handleCompleteTaskManually}
          disabled={isRunning}
          className="bg-gray-200 hover:bg-red-400 text-light-text font-bold py-2 px-4 rounded-full shadow-lg transition-colors dark:bg-dark-primary dark:hover:bg-red-700 dark:text-dark-text disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Complete Task
        </button>
      )}
    </div>
  );
}