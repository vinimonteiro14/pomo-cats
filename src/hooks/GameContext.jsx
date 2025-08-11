import React, { createContext, useContext } from "react";
import { useGameState } from "./useGameState";

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const gameState = useGameState();

  return (
    <GameContext.Provider value={gameState}>{children}</GameContext.Provider>
  );
};