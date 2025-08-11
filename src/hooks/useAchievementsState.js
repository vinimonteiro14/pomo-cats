import { useState, useCallback } from "react";
import useLocalStorage from "./useLocalStorage";

const achievementsData = [
  {
    id: 1,
    title: "First Pomodoro!",
    description: "Complete your first Pomodoro cycle.",
    icon: "🍅",
    condition: (state) => state.totalCompleted >= 1,
  },
  {
    id: 2,
    title: "Focus Addict",
    description: "Complete 10 Pomodoros.",
    icon: "🧠",
    condition: (state) => state.totalCompleted >= 10,
  },
  {
    id: 3,
    title: "Beginner Millionaire",
    description: "Accumulate 100 coins.",
    icon: "💰",
    condition: (state) => state.coins >= 100,
  },
  {
    id: 4,
    title: "Beginner Collector",
    description: "Unlock 2 cats.",
    icon: "🐾",
    condition: (state) => state.unlockedCats.length >= 2,
  },
  {
    id: 5,
    title: "Streak Master",
    description: "Maintain a 3-day streak.",
    icon: "🔥",
    condition: (state) => state.streakCount >= 3,
  },
  {
    id: 6,
    title: "Pomodoro Pro",
    description: "Complete 50 Pomodoros.",
    icon: "🏅",
    condition: (state) => state.totalCompleted >= 50,
  },
  {
    id: 7,
    title: "Full Collection",
    description: "Unlock all cats.",
    icon: "😻",
    condition: (state) => state.unlockedCats.length >= 5,
  },
  {
    id: 8,
    title: "Focus Treasurer",
    description: "Accumulate 500 coins.",
    icon: "💎",
    condition: (state) => state.coins >= 500,
  },
];

export const useAchievementsState = () => {
  const [unlockedAchievements, setUnlockedAchievements] = useLocalStorage(
    "unlockedAchievements",
    []
  );

  const unlockAchievement = useCallback(
    (achievementId) => {
      setUnlockedAchievements((prev) => {
        if (!prev.includes(achievementId)) {
          const newAchievements = [...prev, achievementId];
          const achievement = achievementsData.find(
            (a) => a.id === achievementId
          );
          if (achievement) {
            alert(`🎉 Achievement Unlocked: ${achievement.title}!`);
          }
          return newAchievements;
        }
        return prev;
      });
    },
    [setUnlockedAchievements]
  );

  const achievements = achievementsData.map((achievement) => ({
    ...achievement,
    unlocked: unlockedAchievements.includes(achievement.id),
  }));

  return {
    achievements,
    unlockedAchievements,
    unlockAchievement,
  };
};
