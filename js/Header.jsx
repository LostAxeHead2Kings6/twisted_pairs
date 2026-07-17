import "../css/Header.css";
import HealthBar from "./HealthBar.jsx";

function Header() {
    return (
        <header className="header">
            <HealthBar />
            <h1 className="header__title">Twisted Pairs</h1>
            <img src="/img/volume.png" class="volume_status"></img>
        </header>
    );
}

export default Header;
