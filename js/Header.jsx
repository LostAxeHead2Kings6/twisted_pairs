import "../css/Header.css";
import HealthBar from "./HealthBar.jsx";

function Header({ health, musicOn, onToggleMusic }) {
    return (
        <header className="header">
            <HealthBar lives={health} />
            <h1 className="header__title">Twisted Pairs</h1>
            <img
                src={musicOn ? "/img/volume.png" : "/img/volum_off.png"}
                className="volume_status"
                onClick={onToggleMusic}
                alt={musicOn ? "Mute music" : "Unmute music"}
            />
        </header>
    );
}

export default Header;
