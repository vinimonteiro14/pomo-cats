import { useState, useEffect } from "react";
import useLocalStorage from "./useLocalStorage";
import { useTimerState } from "./useTimerState";
import { useTasksState } from "./useTasksState";
import { useStoreState } from "./useStoreState";
import { useAchievementsState } from "./useAchievementsState";

export const useGameState = () => {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [showAchievements, setShowAchievements] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const tasksState = useTasksState();
  const storeState = useStoreState();
  const achievementsState = useAchievementsState();

  const timerState = useTimerState(
    tasksState.completeTask,
    tasksState.currentTask,
    storeState.setCoins
  );

  useEffect(() => {
    if (
      timerState.totalCompleted >= 1 &&
      !achievementsState.unlockedAchievements.includes("firstPomodoro")
    ) {
      achievementsState.unlockAchievement("firstPomodoro");
    }

    if (
      storeState.unlockedCats.length >= 1 &&
      !achievementsState.unlockedAchievements.includes("firstCat")
    ) {
      achievementsState.unlockAchievement("firstCat");
    }
  }, [
    timerState.totalCompleted,
    storeState.unlockedCats,
    achievementsState.unlockedAchievements,
    achievementsState.unlockAchievement,
  ]);
  return {
    ...timerState,
    ...tasksState,
    ...storeState,
    ...achievementsState,
    theme,
    toggleTheme,
    showAchievements,
    setShowAchievements,
    showSettings,
    setShowSettings,
  };
};
