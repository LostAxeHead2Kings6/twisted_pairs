import { useMemo } from "react";
import "../css/Header.css";

function HealthBar({ lives = 3 }) {
    const health_deck = useMemo(() => makeHealthDeck(lives), [lives]);

    return (
        <div className="health-container">
            <div className="health-label">LIFE STATUS</div>
            <div className="health-bar">
                {health_deck.map((aliveOrDead, index) => (
                    <img
                        src="img/heart.png"
                        key={index}
                        style={{ opacity: aliveOrDead ? 1 : 0.3 }}
                    />
                ))}
            </div>
        </div>
    );
}

function makeHealthDeck(healthCount) {
    const deck = [];

    for (let i = 0; i < healthCount; i++) {
        deck.push(true);
    }

    if (healthCount < 3) {
        for (let x = healthCount; x < 3; x++) {
            deck.push(false);
        }
    }

    return deck;
}

export default HealthBar;
