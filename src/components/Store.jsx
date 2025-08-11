import { cats } from "../data/cats";

export default function Store({ coins, setCoins, unlockedCats, setUnlockedCats }) {
  const buyCat = (cat) => {
    if (coins >= cat.price && !unlockedCats.includes(cat.id)) {
      setCoins((prev) => prev - cat.price);
      setUnlockedCats((prev) => [...prev, cat.id]);
      alert(`You bought ${cat.name} 🐱`);
    } else {
      alert("Insufficient coins or cat already purchased!");
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">Cat Shop 🐱</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {cats.map((cat) => (
          <div key={cat.id} className="bg-light-primary dark:bg-dark-primary rounded-xl p-4 text-center shadow-md">
            <img src={cat.image} alt={cat.name} className="w-24 h-24 mx-auto mb-2 rounded-full border-2 border-light-secondary dark:border-dark-secondary" />
            <span className="block font-semibold text-lg text-light-text dark:text-dark-text">{cat.name}</span>
            <span className="block text-light-text dark:text-dark-text mb-2">{cat.price} 🪙</span>
            <button
              onClick={() => buyCat(cat)}
              disabled={unlockedCats.includes(cat.id) || coins < cat.price}
              className={`w-full py-2 rounded-full text-white font-semibold transition-colors
                           ${unlockedCats.includes(cat.id) ? 'bg-light-secondary dark:bg-dark-secondary cursor-not-allowed' : 'bg-light-secondary dark:bg-dark-secondary hover:bg-light-primary dark:hover:bg-dark-secondary'}`}
            >
              {unlockedCats.includes(cat.id) ? "Purchased!" : "Buy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}