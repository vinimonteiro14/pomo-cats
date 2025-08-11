import Timer from "./Timer.jsx";
import TaskList from "./TaskList.jsx";
import { useState, useEffect } from "react";
import { useGame } from "../hooks/GameContext.jsx";

export default function Home() {
  const {
    coins,
    completedToday,
    currentTask,
    companionCat,
  } = useGame();

  const [coinAnimation, setCoinAnimation] = useState(false);

  useEffect(() => {
    if (coins !== 0) {
      setCoinAnimation(true);
      const timer = setTimeout(() => setCoinAnimation(false), 300);
      return () => clearTimeout(timer);
    }
  }, [coins]);

  return (
    <>
      <h1 className="text-4xl font-bold text-light-text dark:text-dark-text mb-2">
        PomoCats<br/>
        {companionCat ? (
          <img src={companionCat.image} alt={companionCat.name} className="inline-block h-20 w-20 ml-2" />
        ) : (
          <span className="ml-2">🐱</span>
        )}
      </h1>

      {currentTask && (
        <div className="mt-4">
          <h2 className="text-2xl font-semibold text-light-text dark:text-dark-text mb-2">Current Task:</h2>
          <div className="flex-1 min-w-0">
          <p className="text-xl text-light-text dark:text-dark-text truncate">{currentTask.text}</p>
          </div>
        </div>
      )}

      <Timer />
      <TaskList />
    </>
  );
}