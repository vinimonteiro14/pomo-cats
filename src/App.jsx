import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import StorePage from "./components/StorePage";
import Achievements from "./components/Achievements";
import Settings from "./components/Settings";
import Navbar from "./components/Navbar";
import { GameProvider, useGame } from "./hooks/GameContext.jsx";

function AppContent() {
  const {
    theme, toggleTheme,
    showAchievements, setShowAchievements,
    unlockedAchievements,
    showSettings, setShowSettings,
    pomodoroDuration, setPomodoroDuration,
    breakDuration, setBreakDuration,
    longBreakDuration, setLongBreakDuration,
    dailyGoal, setDailyGoal
  } = useGame();

  return (
    <div className={`${theme === "dark" ? "dark" : ""}
      min-h-screen flex items-center justify-center p-4 font-sans
      bg-light-background dark:bg-dark-background
      transition-colors duration-500`}
    >
      <div className="bg-light-background dark:bg-dark-background rounded-3xl shadow-soft dark:shadow-soft-dark p-8 max-w-lg w-full text-center">
        <Navbar
            toggleTheme={toggleTheme}
            theme={theme}
            setShowAchievements={setShowAchievements}
            setShowSettings={setShowSettings}
        />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<StorePage />} />
        </Routes>

        {showAchievements && (
          <Achievements
            unlockedAchievements={unlockedAchievements}
            onClose={() => setShowAchievements(false)}
          />
        )}

        {showSettings && (
          <Settings
            pomodoroDuration={pomodoroDuration} setPomodoroDuration={setPomodoroDuration}
            breakDuration={breakDuration} setBreakDuration={setBreakDuration}
            longBreakDuration={longBreakDuration} setLongBreakDuration={setLongBreakDuration}
            dailyGoal={dailyGoal} setDailyGoal={setDailyGoal}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </BrowserRouter>
  );
}