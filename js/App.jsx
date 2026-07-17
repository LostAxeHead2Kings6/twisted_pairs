import { useEffect, useRef, useState } from "react";
import Header from "./Header.jsx";
import CardTable from "./CardTable.jsx";
import RetryButton from "./RetryButton.jsx";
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
const SHAKE_DURATION = 400;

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
    const [musicOn, setMusicOn] = useState(true);
    const [shake, setShake] = useState(false);
    const audioRef = useRef(null);

    const gameStatus =
        health <= 0
            ? "lost"
            : deck.every((card) => card.matched)
              ? "won"
              : "playing";

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (musicOn) {
            audio.play().catch(() => {});
        } else {
            audio.pause();
        }
    }, [musicOn]);

    useEffect(() => {
        function resumeOnFirstInteraction() {
            const audio = audioRef.current;
            if (audio && musicOn && audio.paused) {
                audio.play().catch(() => {});
            }
        }
        document.addEventListener("pointerdown", resumeOnFirstInteraction, {
            once: true,
        });
        return () =>
            document.removeEventListener(
                "pointerdown",
                resumeOnFirstInteraction,
            );
    }, [musicOn]);

    function handleToggleMusic() {
        setMusicOn((prevMusicOn) => !prevMusicOn);
    }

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
                setShake(true);
                setTimeout(() => setShake(false), SHAKE_DURATION);
            }, MISMATCH_DELAY);
        }
    }

    function handleRetry() {
        setDeck(createDeck());
        setSelected([]);
        setLocked(false);
        setHealth(STARTING_HEALTH);
        setShake(false);
        setMusicOn(true);

        const audio = audioRef.current;
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
        }
    }

    const cards = deck.map((card, index) => ({
        icon: card.icon,
        matched: card.matched,
        faceUp: card.matched || selected.includes(index),
    }));

    return (
        <div className="app">
            <audio ref={audioRef} src="/sounds/underground.mp3" loop />
            <div className={`app__game${shake ? " app__game--shake" : ""}`}>
                <Header
                    health={health}
                    musicOn={musicOn}
                    onToggleMusic={handleToggleMusic}
                />
                <CardTable cards={cards} onCardClick={handleCardClick} />
            </div>
            {gameStatus !== "playing" && (
                <div className={`game-overlay game-overlay--${gameStatus}`}>
                    <div className="game-overlay__content">
                        <span className="game-overlay__message">
                            {gameStatus === "lost" ? "GAME OVER" : "YOU WIN"}
                        </span>
                        <RetryButton onClick={handleRetry} />
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
