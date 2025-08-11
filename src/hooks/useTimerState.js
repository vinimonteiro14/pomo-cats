import { useState, useEffect, useMemo } from "react";
import useLocalStorage from "./useLocalStorage";

const DEFAULT_POMODORO_DURATION = 25;
const DEFAULT_BREAK_DURATION = 5;
const DEFAULT_LONG_BREAK_DURATION = 15;
const DEFAULT_DAILY_GOAL = 8;
const audio = new Audio("/sounds/bell.mp3");

export const useTimerState = (completeTask, currentTask, setCoins) => {
  const [pomodoroDuration, setPomodoroDuration] = useLocalStorage(
    "pomodoroDuration",
    DEFAULT_POMODORO_DURATION
  );
  const [breakDuration, setBreakDuration] = useLocalStorage(
    "breakDuration",
    DEFAULT_BREAK_DURATION
  );
  const [longBreakDuration, setLongBreakDuration] = useLocalStorage(
    "longBreakDuration",
    DEFAULT_LONG_BREAK_DURATION
  );
  const [dailyGoal, setDailyGoal] = useLocalStorage(
    "dailyGoal",
    DEFAULT_DAILY_GOAL
  );

  const [completedToday, setCompletedToday] = useLocalStorage(
    "completedToday",
    0
  );
  const [streakCount, setStreakCount] = useLocalStorage("streakCount", 0);
  const [totalCompleted, setTotalCompleted] = useLocalStorage(
    "totalCompleted",
    0
  );
  const [pomodorosSinceLongBreak, setPomodorosSinceLongBreak] = useLocalStorage(
    "pomodorosSinceLongBreak",
    0
  );

  const [isRunning, setIsRunning] = useLocalStorage("isTimerRunning", false);
  const [isPomodoro, setIsPomodoro] = useLocalStorage("isPomodoro", true);

  const initialTime = useMemo(() => {
    return isPomodoro
      ? pomodoroDuration * 60
      : pomodorosSinceLongBreak % 4 === 0 && pomodorosSinceLongBreak !== 0
      ? longBreakDuration * 60
      : breakDuration * 60;
  }, [
    isPomodoro,
    pomodoroDuration,
    breakDuration,
    longBreakDuration,
    pomodorosSinceLongBreak,
  ]);

  const [time, setTime] = useLocalStorage("time", initialTime);

  useEffect(() => {
    setTime(initialTime);
  }, [initialTime, setTime]);

  useEffect(() => {
    let timer;
    if (isRunning && time > 0) {
      timer = setInterval(() => setTime((t) => t - 1), 1000);
    } else if (time === 0 && isRunning) {
      clearInterval(timer);
      setIsRunning(false);
      audio.play();

      if (isPomodoro) {
        const baseCoins = 5;
        let totalCoins = baseCoins;
        let alertMessage = `Pomodoro completed! +${baseCoins} coins 🪙`;

        if (currentTask) {
          alertMessage = `Task "${currentTask.text}" completed! +${baseCoins} coins 🪙`;
          completeTask(currentTask.id);
        }

        const newCompletedToday = completedToday + 1;
        setCompletedToday(newCompletedToday);
        const newTotalCompleted = totalCompleted + 1;
        setTotalCompleted(newTotalCompleted);

        if (newCompletedToday === dailyGoal) {
          const dailyBonus = 20;
          totalCoins += dailyBonus;
          alertMessage += `\nDaily goal reached! +${dailyBonus} coins! 🎉`;
          setStreakCount((prevStreak) => prevStreak + 1);
          alertMessage += `\n${completedToday + 1}-day streak! 🔥`;
        }

        setPomodorosSinceLongBreak((prev) => prev + 1);
        setCoins((prev) => prev + totalCoins);
        alert(alertMessage);

        setIsPomodoro(false);
      } else {
        alert("Break completed! Time to focus again. 🐱");
        if (pomodorosSinceLongBreak % 4 === 0) {
          setPomodorosSinceLongBreak(0);
        }
        setIsPomodoro(true);
      }
    }
    return () => clearInterval(timer);
  }, [
    isRunning,
    time,
    setTime,
    isPomodoro,
    setIsPomodoro,
    pomodorosSinceLongBreak,
    setPomodorosSinceLongBreak,
    completeTask,
    currentTask,
    completedToday,
    setCompletedToday,
    totalCompleted,
    setTotalCompleted,
    dailyGoal,
    setStreakCount,
    setCoins,
  ]);

  const toggleTimer = () => setIsRunning((prev) => !prev);
  const resetTimer = () => {
    setIsRunning(false);
    const newInitialTime = isPomodoro
      ? pomodoroDuration * 60
      : pomodorosSinceLongBreak % 4 === 0 && pomodorosSinceLongBreak !== 0
      ? longBreakDuration * 60
      : breakDuration * 60;
    setTime(newInitialTime);
  };

  const skipBreak = () => {
    setIsPomodoro(true);
    setIsRunning(false);
    setTime(pomodoroDuration * 60);
  };

  return {
    time,
    isRunning,
    isPomodoro,
    toggleTimer,
    resetTimer,
    setIsPomodoro,
    skipBreak,

    pomodoroDuration,
    setPomodoroDuration,
    breakDuration,
    setBreakDuration,
    longBreakDuration,
    setLongBreakDuration,
    dailyGoal,
    setDailyGoal,
    completedToday,
    setCompletedToday,
    streakCount,
    setStreakCount,
    totalCompleted,
    setTotalCompleted,
    pomodorosSinceLongBreak,
    setPomodorosSinceLongBreak,
  };
};
