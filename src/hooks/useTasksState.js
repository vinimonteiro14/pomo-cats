import { useState, useCallback, useMemo } from "react";
import useLocalStorage from "./useLocalStorage";

export const useTasksState = () => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [currentTaskId, setCurrentTaskId] = useLocalStorage(
    "currentTaskId",
    null
  );

  const currentTask = useMemo(() => {
    return tasks.find((task) => task.id === currentTaskId) || null;
  }, [tasks, currentTaskId]);

  const addTask = useCallback(
    (text) => {
      const newTask = { id: Date.now(), text, completed: false };
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setCurrentTaskId(newTask.id);
    },
    [setTasks, setCurrentTaskId]
  );

  const completeTask = useCallback(
    (id) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: true } : task
        )
      );
      setCurrentTaskId(null);
    },
    [setTasks, setCurrentTaskId]
  );

  const selectTask = useCallback(
    (id) => {
      setCurrentTaskId(id);
    },
    [setCurrentTaskId]
  );

  const removeTask = useCallback(
    (id) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
      if (currentTaskId === id) {
        setCurrentTaskId(null);
      }
    },
    [setTasks, setCurrentTaskId, currentTaskId]
  );

  const clearCompletedTasks = useCallback(() => {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  }, [setTasks]);

  const reorderTasks = useCallback(
    (newTasks) => {
      setTasks(newTasks);
    },
    [setTasks]
  );

  const editTask = useCallback(
    (id, newText) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, text: newText } : task
        )
      );
    },
    [setTasks]
  );

  return {
    tasks,
    addTask,
    completeTask,
    selectTask,
    removeTask,
    clearCompletedTasks,
    reorderTasks,
    editTask,
    currentTask,
    currentTaskId,
    setCurrentTaskId,
  };
};
