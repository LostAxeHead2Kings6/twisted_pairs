import '../css/Card.css'

function Card({ icon, faceUp, matched, onClick }) {
  return (
    <div
      className={`card${faceUp ? ' card--face-up' : ''}${matched ? ' card--matched' : ''}`}
      onClick={onClick}
    >
      <div className="card__inner">
        <div className="card__face card__face--front">
          <img src={`/img/cards/icon-${icon}.svg`} alt={icon} />
        </div>
        <div className="card__face card__face--back">
          <img src="/img/card-back-dark.svg" alt="card back" />
        </div>
      </div>
    </div>
  )
}

export default Card
