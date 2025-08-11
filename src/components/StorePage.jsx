import React, { useEffect } from 'react';
import Store from "./Store";
import CatCollection from "./CatCollection";
import { useGame } from '../hooks/GameContext.jsx';

export default function StorePage() {
    const {
        coins, setCoins,
        unlockedCats, setUnlockedCats,
        buyCat,
        companionCat,
        selectCompanionCat,
    } = useGame();

    useEffect(() => {
        console.log("Unlocked Cats on StorePage:", unlockedCats);
    }, [unlockedCats]);

    return (
        <>
            <h1 className="text-4xl font-bold text-light-text dark:text-dark-text mb-2">Cat Shop 🐱</h1>
            <p className="text-xl text-light-text dark:text-dark-text mb-6">
                Coins: {coins} 🪙
            </p>
            <Store
                unlockedCats={unlockedCats}
                buyCat={buyCat}
            />
            <CatCollection
                unlockedCats={unlockedCats}
                companionCat={companionCat}
                selectCompanionCat={selectCompanionCat}
            />
        </>
    );
}