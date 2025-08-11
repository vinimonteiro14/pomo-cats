import { useState, useEffect } from "react";
import useLocalStorage from "./useLocalStorage";
import { cats } from "../data/cats.js";

export const useStoreState = () => {
  const [coins, setCoins] = useLocalStorage("coins", 0);
  const [companionCat, setCompanionCat] = useLocalStorage("companionCat", null);

  const [fontSize, setFontSize] = useLocalStorage("fontSize", "base");

  const [unlockedCats, setUnlockedCats] = useState(() => {
    try {
      const item = window.localStorage.getItem("unlockedCats");
      const storedValue = item ? JSON.parse(item) : [];

      if (
        Array.isArray(storedValue) &&
        storedValue.every((catId) => typeof catId === "string")
      ) {
        console.log("Detected old data format. Converting to objects.");
        const migratedCats = storedValue
          .map((catId) => {
            return cats.find((c) => c.id === catId);
          })
          .filter(Boolean);

        window.localStorage.setItem(
          "unlockedCats",
          JSON.stringify(migratedCats)
        );
        return migratedCats;
      }
      return storedValue;
    } catch (error) {
      console.error("Error loading unlockedCats from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("unlockedCats", JSON.stringify(unlockedCats));
    } catch (error) {
      console.error("Error saving unlockedCats to localStorage", error);
    }
  }, [unlockedCats]);

  const buyCat = (cat) => {
    if (coins >= cat.price && !unlockedCats.some((c) => c.id === cat.id)) {
      setCoins((prev) => prev - cat.price);
      setUnlockedCats((prev) => {
        const newUnlockedCats = [...prev, cat];
        setCompanionCat(cat);
        return newUnlockedCats;
      });
      alert(`🎉 Congratulations! You bought the cat ${cat.name}!`);
      return true;
    } else if (unlockedCats.some((c) => c.id === cat.id)) {
      alert(`You already have this cat!`);
      return false;
    } else {
      alert("Insufficient coins!");
      return false;
    }
  };

  const selectCompanionCat = (cat) => {
    if (cat && cat.id) {
      setCompanionCat(cat);
      alert(`The cat ${cat.name} is now your companion!`);
    } else {
      alert("Error: Invalid cat selected.");
    }
  };

  const updateFontSize = (size) => {
    setFontSize(size);
  };

  return {
    coins,
    setCoins,
    unlockedCats,
    setUnlockedCats,
    companionCat,
    setCompanionCat,
    buyCat,
    selectCompanionCat,
    fontSize,
    updateFontSize,
  };
};
