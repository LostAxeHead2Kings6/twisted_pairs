import { useState } from "react";
import Header from "./Header.jsx";
import CardTable from "./CardTable.jsx";
import "../css/App.css";

const ICONS = [
    "crown",
    "diamond",
    "key",
    "moon",
    "potion",
    "skull",
    "star",
    "torch",
    "wolf",
];
const STARTING_HEALTH = 3;
const MISMATCH_DELAY = 600;

function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function createDeck() {
    return shuffle([...ICONS, ...ICONS]).map((icon) => ({
        icon,
        matched: false,
    }));
}

function App() {
    const [deck, setDeck] = useState(createDeck);
    const [selected, setSelected] = useState([]);
    const [locked, setLocked] = useState(false);
    const [health, setHealth] = useState(STARTING_HEALTH);

    const gameStatus =
        health <= 0
            ? "lost"
            : deck.every((card) => card.matched)
              ? "won"
              : "playing";

    function handleCardClick(index) {
        if (locked || gameStatus !== "playing") return;
        if (deck[index].matched || selected.includes(index)) return;

        const nextSelected = [...selected, index];
        setSelected(nextSelected);

        if (nextSelected.length < 2) return;

        const [firstIndex, secondIndex] = nextSelected;
        const isMatch = deck[firstIndex].icon === deck[secondIndex].icon;

        setLocked(true);

        if (isMatch) {
            setDeck((prevDeck) =>
                prevDeck.map((card, i) =>
                    i === firstIndex || i === secondIndex
                        ? { ...card, matched: true }
                        : card,
                ),
            );
            setSelected([]);
            setLocked(false);
        } else {
            setTimeout(() => {
                setSelected([]);
                setHealth((prevHealth) => prevHealth - 1);
                setLocked(false);
            }, MISMATCH_DELAY);
        }
    }

    const cards = deck.map((card, index) => ({
        icon: card.icon,
        matched: card.matched,
        faceUp: card.matched || selected.includes(index),
    }));

    return (
        <div className="app">
            <Header health={health} />
            <CardTable cards={cards} onCardClick={handleCardClick} />
            {gameStatus !== "playing" && (
                <div className={`game-overlay game-overlay--${gameStatus}`}>
                    <span className="game-overlay__message">
                        {gameStatus === "lost" ? "GAME OVER" : "YOU WIN"}
                    </span>
                </div>
            )}
        </div>
    );
}

export default App;
